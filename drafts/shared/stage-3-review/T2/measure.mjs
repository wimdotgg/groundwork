import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OUT_DIR = '.artifacts/s3-stage-review/T2';
const RESULTS_FILE = path.join(OUT_DIR, 'results.json');
const CPU_SAMPLE_MS = 2000;
const CONDITION_LIMIT_MS = 75_000;
const BUSY_LIFETIME_MS = 120_000;
const KILL_WAIT_MS = 5_000;
const ROUNDS = 6;
const BUSY_SCRIPT = 'const end = Number(process.argv[1]); let x = 0; while (Date.now() < end) x += Math.sqrt(x + 1);';
const NOT_OK = /^(\s*)not ok \d+ - (.*)$/;
const ERROR_LINE = /^\s*error: (.*)$/;
const NEXT_RESULT = /^\s*(not )?ok \d+ - /;
const TESTS_SUMMARY = /^# tests (\d+)$/m;

const SUBJECTS = [
  {
    key: 'today',
    perRound: 5,
    args: ['--test-name-pattern', 'masking growth stays below quadratic', 'scripts/ci/test-integrity.test.mjs'],
  },
  { key: 'A', perRound: 1, args: ['.artifacts/s3-stage-review/V1/growth-candidate.test.mjs'] },
  { key: 'B', perRound: 1, args: ['.artifacts/s3-stage-review/V1/growth-candidate-b.test.mjs'] },
];
const PLAN = Array.from({ length: ROUNDS }, () =>
  SUBJECTS.flatMap((subject) => Array(subject.perRound).fill(subject)),
).flat();

const CPU_COUNT = os.availableParallelism();
const CONDITIONS = [
  { key: 'idle', busy: 0 },
  { key: 'load1', busy: CPU_COUNT },
  { key: 'load2', busy: 2 * CPU_COUNT },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const hasExited = (child) => child.exitCode !== null || child.signalCode !== null;

function cpuTimes() {
  return os.cpus().map(({ times: t }) => ({ busy: t.user + t.nice + t.sys + t.irq, idle: t.idle }));
}

async function cpuUsagePercent(ms) {
  const before = cpuTimes();
  await sleep(ms);
  const after = cpuTimes();
  let busy = 0;
  let idle = 0;
  after.forEach((cpu, i) => {
    busy += cpu.busy - before[i].busy;
    idle += cpu.idle - before[i].idle;
  });
  return Number(((100 * busy) / (busy + idle)).toFixed(1));
}

function startBusy(count) {
  const end = String(Date.now() + BUSY_LIFETIME_MS);
  return Array.from({ length: count }, () =>
    spawn(process.execPath, ['-e', BUSY_SCRIPT, end], { stdio: 'ignore' }),
  );
}

function waitForExit(child, ms) {
  if (hasExited(child)) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    child.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function stopBusy(children) {
  for (const child of children) {
    if (!hasExited(child)) child.kill();
  }
  await Promise.all(children.map((child) => waitForExit(child, KILL_WAIT_MS)));
  return children.filter((child) => !hasExited(child)).length;
}

function findError(lines, start) {
  for (const line of lines.slice(start + 1)) {
    if (NEXT_RESULT.test(line)) break;
    const match = ERROR_LINE.exec(line);
    if (match) return match[1];
  }
  return '(no error line)';
}

function parseTap(stdout) {
  const lines = stdout.split(/\r?\n/);
  const failures = [];
  lines.forEach((line, index) => {
    const match = NOT_OK.exec(line);
    if (!match || match[2].endsWith('.mjs')) return;
    failures.push({ name: match[2], message: findError(lines, index) });
  });
  const summary = TESTS_SUMMARY.exec(stdout);
  return { testsRan: summary ? Number(summary[1]) : null, failures };
}

function runSubject(subject) {
  const started = Date.now();
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=tap', ...subject.args], {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
  });
  const wallMs = Date.now() - started;
  if (result.error) throw result.error;
  const { testsRan, failures } = parseTap(result.stdout ?? '');
  if (result.status !== 0 && failures.length === 0) {
    const firstStderr = (result.stderr ?? '').split(/\r?\n/).find((line) => line.trim()) ?? '';
    failures.push({ name: `(nonzero exit ${result.status})`, message: firstStderr });
  }
  return { wallMs, testsRan, failures, failed: failures.length > 0 };
}

function newStats() {
  return { runs: 0, failedRuns: 0, testsRan: new Set(), failures: new Map(), wallMs: [] };
}

function record(stats, run) {
  stats.runs += 1;
  stats.wallMs.push(run.wallMs);
  stats.testsRan.add(run.testsRan);
  if (run.failed) stats.failedRuns += 1;
  for (const failure of run.failures) {
    const entry = stats.failures.get(failure.name) ?? { count: 0, message: failure.message };
    entry.count += 1;
    stats.failures.set(failure.name, entry);
  }
}

function median(sorted) {
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function summarise(stats) {
  const sorted = [...stats.wallMs].sort((a, b) => a - b);
  return {
    runs: stats.runs,
    failedRuns: stats.failedRuns,
    testsRan: [...stats.testsRan],
    failures: Object.fromEntries(stats.failures),
    wallMs: { smallest: sorted[0], median: median(sorted), largest: sorted.at(-1) },
  };
}

async function runCondition(condition) {
  const busy = startBusy(condition.busy);
  const started = Date.now();
  const stats = Object.fromEntries(SUBJECTS.map((subject) => [subject.key, newStats()]));
  let limitHit = false;
  let leftAlive = 0;
  try {
    for (const subject of PLAN) {
      if (Date.now() - started > CONDITION_LIMIT_MS) {
        limitHit = true;
        break;
      }
      record(stats[subject.key], runSubject(subject));
    }
  } finally {
    leftAlive = await stopBusy(busy);
  }
  const subjects = Object.fromEntries(Object.entries(stats).map(([key, value]) => [key, summarise(value)]));
  return {
    condition: condition.key,
    busyProcesses: condition.busy,
    limitHit,
    busyLeftAlive: leftAlive,
    durationMs: Date.now() - started,
    subjects,
  };
}

function printTable(report) {
  for (const condition of report.conditions) {
    console.log(`${condition.condition} busy=${condition.busyProcesses} limitHit=${condition.limitHit} busyLeftAlive=${condition.busyLeftAlive}`);
    for (const [key, subject] of Object.entries(condition.subjects)) {
      const { smallest, median: mid, largest } = subject.wallMs;
      const names = Object.entries(subject.failures)
        .map(([name, entry]) => `${name} x${entry.count}`)
        .join('; ') || 'none';
      console.log(`  ${key} runs=${subject.runs} failed=${subject.failedRuns} testsRan=${subject.testsRan.join(',')} wall=${smallest}/${mid}/${largest}ms failures=${names}`);
      for (const [name, entry] of Object.entries(subject.failures)) {
        console.log(`    ${name}: ${entry.message}`);
      }
    }
  }
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  console.log(`node ${process.version}; CPUs ${os.cpus().length}; availableParallelism ${CPU_COUNT}`);
  const cpuBeforeIdle = await cpuUsagePercent(CPU_SAMPLE_MS);
  console.log(`CPU use over 2 s before idle: ${cpuBeforeIdle}%`);
  const report = { node: process.version, cpuCount: os.cpus().length, cpuBeforeIdlePercent: cpuBeforeIdle, conditions: [] };
  for (const condition of CONDITIONS) {
    report.conditions.push(await runCondition(condition));
    writeFileSync(RESULTS_FILE, JSON.stringify(report, null, 2));
  }
  printTable(report);
}

await main();
