const pages = [
  ['transfer', 'https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/transferring-an-issue-to-another-repository', ['redirect', 'transfer']],
  ['username', 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-user-account-settings/changing-your-github-username', ['available', 'old username']],
  ['delete-run', 'https://docs.github.com/en/rest/actions/workflow-runs?apiVersion=2022-11-28#delete-a-workflow-run', ['Delete a workflow run', 'write access']],
  ['update-review', 'https://docs.github.com/en/rest/pulls/reviews?apiVersion=2022-11-28#update-a-review-for-a-pull-request', ['Updates the contents', 'Pull requests repository permissions']],
];
const clean = (html) => html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '')
  .replace(/<[^>]*>/g, ' ').replace(/&(?:nbsp|amp|quot|lt|gt);/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
for (const [name, url, needles] of pages) {
  const response = await fetch(url);
  const text = clean(await response.text());
  console.log(`\nSOURCE ${name}: ${url} [HTTP ${response.status}]`);
  for (const needle of needles) {
    const index = text.toLowerCase().indexOf(needle.toLowerCase());
    console.log(`${needle}: ${index < 0 ? 'NOT FOUND' : text.slice(Math.max(0, index - 250), index + 800)}`);
  }
}
