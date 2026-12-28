// Usage: node check-issue-text.mjs ISSUE_TEXT_MD BODY_FILE. Every "Old" of the section on #408 must stand exactly once in the body.
import { readFile } from 'node:fs/promises';

const [text, body] = (await Promise.all(process.argv.slice(2, 4).map((file) => readFile(file, 'utf8')))).map((each) => each.replaceAll('\r\n', '\n'));
const section = text.slice(text.indexOf('\n## #408'), text.indexOf('\n## #419'));
const olds = [...section.matchAll(/Old:\n```text\n([\s\S]*?)\n```/g)].map((match) => match[1]);
const counts = olds.map((old) => body.split(old).length - 1);
counts.forEach((count, index) => count === 1 || console.error(`pair ${index + 1}: found ${count} times`));
console.log(`${counts.filter((count) => count === 1).length} of ${olds.length} old texts stand exactly once`);
process.exitCode = olds.length > 0 && counts.every((count) => count === 1) ? 0 : 1;
