// The rule of this project for pull requests: the heading of its own template is there.
const JUDGED_ELSEWHERE = [];
const { PR_AUTHOR = '', PR_BODY = '' } = process.env;
const isFine = JUDGED_ELSEWHERE.includes(PR_AUTHOR) || /^## What changed\r?$/m.test(PR_BODY);
if (!isFine) console.error('The pull request has no heading "## What changed".');
process.exit(isFine ? 0 : 1);
