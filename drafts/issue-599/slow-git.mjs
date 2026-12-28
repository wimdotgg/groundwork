// Evidence for AC5: every Git call a guard process makes takes 4 s longer, inside the time the guard measures.
// Three calls in sequence are over 10 s. Loaded through NODE_OPTIONS; only a guard process is changed.
import childProcess from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { appendFileSync } from 'node:fs';
const isGuard = /edit-guard\.mjs$/.test(process.argv[1] ?? '') || process.execArgv.some((value) => value.includes('edit-guard.mjs'));
if (isGuard) {
  const { execFile } = childProcess;
  childProcess.execFile = (file, args, options, done) => {
    const started = Date.now();
    if (args.includes('alias.wait=!sleep 8')) return execFile(file, args, options, done);
    return execFile(file, args, options, (...result) => {
      const left = options.timeout - (Date.now() - started);
      const cut = left < 4000;
      setTimeout(() => {
        appendFileSync(process.env.SLOW_GIT_LOG, `${process.pid} ${Date.now() - started} ${cut ? 'cut' : 'full'}\n`);
        if (cut) done(Object.assign(new Error('timeout'), { killed: true, code: null }), '', '');
        else done(...result);
      }, cut ? Math.max(0, left) : 4000);
    });
  };
  syncBuiltinESMExports();
}
