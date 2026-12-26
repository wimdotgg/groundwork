// Shared by the scripts of stage 6D. A script collects its changes in memory; nothing is written when one place no longer fits.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const LINE_LIMIT = 400;
const FILE_LIMIT = 20;
const lf = (text) => text.replaceAll('\r\n', '\n');

export class Tree {
  constructor(root, task) {
    this.root = path.resolve(root);
    this.task = task;
    this.texts = new Map();
    this.removed = [];
    this.problems = [];
    this.skipped = [];
    if (this.git('status', '--porcelain', '--untracked-files=no').trim() !== '') throw new Error(`${this.root} has uncommitted changes`);
  }

  git(...args) {
    return execFileSync('git', ['-C', this.root, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  }

  exists(file) {
    return !this.removed.includes(file) && (this.texts.has(file) || existsSync(path.join(this.root, file)));
  }

  text(file) {
    if (!this.exists(file)) { this.problems.push(`${file}: is gone`); return ''; }
    if (!this.texts.has(file)) this.texts.set(file, lf(readFileSync(path.join(this.root, file), 'utf8')));
    return this.texts.get(file);
  }

  /** Whole files only; a file that is gone already is named, not an error (an early-stop path may have removed it). */
  remove(files) {
    for (const file of files) {
      if (this.exists(file)) this.removed.push(file);
      else this.skipped.push(file);
    }
  }

  create(file, text) {
    if (this.exists(file)) this.problems.push(`${file}: exists already`);
    this.texts.set(file, text);
  }

  /** `before` has to stand exactly once, or `times` times when given. */
  replace(file, before, after, times = 1) {
    const parts = this.text(file).split(before);
    if (parts.length !== times + 1) {
      this.problems.push(`${file}: found ${parts.length - 1} times instead of ${times}: ${JSON.stringify(before.slice(0, 140))}`);
      return;
    }
    this.texts.set(file, parts.join(after));
  }

  /** The same for a text that only the draft of `task` brings: without it, that is said and nothing else. */
  replaceFrom(task, file, before, after) {
    if (this.exists(file) && this.text(file).includes(before)) this.replace(file, before, after);
    else console.log(`  left out, because ${task} is not merged here: ${file}: ${before.trim().slice(0, 80)}`);
  }

  /** Cuts from `from` up to `to` (not included) and returns what was cut. */
  cut(file, from, to) {
    const text = this.text(file);
    const start = text.indexOf(from);
    const end = start === -1 ? -1 : text.indexOf(to, start + from.length);
    if (end === -1 || text.indexOf(from, start + 1) !== -1) {
      this.problems.push(`${file}: no single block from ${JSON.stringify(from.slice(0, 100))} to ${JSON.stringify(to.slice(0, 60))}`);
      return '';
    }
    this.texts.set(file, text.slice(0, start) + text.slice(end));
    return text.slice(start, end);
  }

  /** Cuts a top-level `test('NAME...', ...)` or function with the blank line after it. */
  cutBlock(file, start) {
    const text = this.text(file);
    const at = text.startsWith(start) ? 0 : text.indexOf(`\n${start}`) + 1;
    if (at === 0 && !text.startsWith(start)) { this.problems.push(`${file}: no block starts with ${JSON.stringify(start.slice(0, 120))}`); return ''; }
    const close = /\n(?:\}\);|\}|\];)\n\n?/g;
    close.lastIndex = at;
    const oneLine = /\n\n?/g;
    oneLine.lastIndex = at;
    const firstLine = text.slice(at, text.indexOf('\n', at));
    const match = /[{[(]$/.test(firstLine) ? close.exec(text) : oneLine.exec(text);
    if (!match) { this.problems.push(`${file}: no end for ${JSON.stringify(start.slice(0, 120))}`); return ''; }
    const end = match.index + match[0].length;
    this.texts.set(file, text.slice(0, at) + text.slice(end));
    return `${text.slice(at, end).trimEnd()}\n`;
  }

  /** Every line of a tracked file that stays and still matches; `known` maps a file pattern to why it may stay. */
  leftovers(pattern, known) {
    const found = [];
    for (const file of this.git('ls-files').split('\n').filter(Boolean)) {
      if (!existsSync(path.join(this.root, file))) continue;
      const lines = lf(readFileSync(path.join(this.root, file), 'utf8')).split('\n');
      lines.forEach((line, index) => { if (pattern.test(line)) found.push({ file, line: index + 1, text: line.trim() }); });
    }
    const reasonOf = ({ file, text }) => known.find(([rule]) => rule.test(`${file}: ${text}`))?.[1];
    const open = found.filter((hit) => !reasonOf(hit));
    const counts = new Map();
    for (const hit of found.filter(reasonOf)) counts.set(reasonOf(hit), (counts.get(reasonOf(hit)) ?? 0) + 1);
    return { open, counts };
  }

  finish({ pattern, known = [] }) {
    if (this.problems.length > 0) {
      console.error(`${this.task}: ${this.problems.length} places no longer fit; nothing was written\n${this.problems.map((line) => `  ${line}`).join('\n')}`);
      process.exitCode = 1;
      return;
    }
    if (this.removed.length > 0) this.git('rm', '-q', '--', ...this.removed);
    for (const [file, text] of this.texts) {
      if (this.removed.includes(file)) continue;
      writeFileSync(path.join(this.root, file), text);
      this.git('add', '--', file);
    }
    this.report();
    const { open, counts } = this.leftovers(pattern, known);
    for (const [reason, count] of counts) console.log(`  ${count} lines may stay: ${reason}`);
    if (open.length === 0) { console.log('  no other line names what is gone'); return; }
    console.log(`  ${open.length} lines still name what is gone:`);
    for (const { file, line, text } of open.slice(0, 25)) console.log(`    ${file}:${line}: ${text.slice(0, 160)}`);
    process.exitCode = 2;
  }

  report() {
    const rows = this.git('diff', '--cached', '--numstat', '--no-renames').trim().split('\n').filter(Boolean).map((row) => row.split('\t'));
    const sum = (index, list) => list.reduce((total, row) => total + Number(row[index]), 0);
    const gone = rows.filter(([, , file]) => this.removed.includes(file));
    const other = rows.filter(([, , file]) => !this.removed.includes(file));
    const lines = sum(0, rows) + sum(1, rows);
    console.log(`${this.task}: ${rows.length} files, +${sum(0, rows)} -${sum(1, rows)} = ${lines} changed lines`);
    console.log(`  deleted files: ${gone.length}, -${sum(1, gone)}; other files: ${other.length}, +${sum(0, other)} -${sum(1, other)}`);
    if (lines > LINE_LIMIT || rows.length > FILE_LIMIT) console.log(`  over the limit of ${LINE_LIMIT} lines or ${FILE_LIMIT} files: needs the owner's size exception`);
    if (this.skipped.length > 0) console.log(`  already gone: ${this.skipped.join(', ')}`);
    for (const [added, deleted, file] of rows) console.log(`    ${this.removed.includes(file) ? 'D' : 'M'} +${added} -${deleted} ${file}`);
  }
}

export function treeOf(task) {
  const [root] = process.argv.slice(2);
  if (!root) throw new Error(`usage: node ${task}.mjs CHECKOUT`);
  return new Tree(root, task);
}

/** The text ranges of the cases, whatever their layout. */
function caseRanges(text) {
  const ranges = [];
  let depth = 0, inString = false, start = 0;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (inString) { if (char === '\\') index += 1; else if (char === '"') inString = false; continue; }
    if (char === '"') inString = true;
    if (char === '{' && depth++ === 0) start = index;
    if (char === '}' && --depth === 0) ranges.push([start, index + 1]);
  }
  return ranges;
}

/** Takes the matching cases out of a JSON list and leaves every other byte. */
export function dropCases(tree, file, { matches, atLeast }) {
  let text = tree.text(file);
  const gone = caseRanges(text).filter(([start, end]) => matches(text.slice(start, end)));
  console.log(`  ${file}: ${gone.length} cases taken out`);
  if (gone.length < atLeast) tree.problems.push(`${file}: only ${gone.length} cases match, ${atLeast} expected`);
  for (const [start, end] of gone.reverse()) {
    const before = text.lastIndexOf('\n', start) + 1;
    text = text.slice(0, before) + text.slice(end).replace(/^\s*,?[ \t]*\n/, '');
  }
  tree.texts.set(file, text.replace(/,(\s*\]\s*)$/, '$1'));
}
