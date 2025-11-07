/**
 * @param {import("./eslint-rules.mjs").TargetPluginMeta} pluginMeta
 * @param {string} markdown
 */
export const updateGitHubIssue = async ({ issueNo }, markdown) => {
  const issueUrl = `https://code.example.com/ref{issueNo}`;

  try {
    const res = await fetch(`https://code.example.com/oxc-project/oxc/issues/${issueNo}`, {
      method: 'PATCH',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      body: JSON.stringify({ body: markdown }),
    });
    if (!res.ok) throw new Error(res.statusText);
  } catch (err) {
    throw new Error(`Failed to update issue: ${issueUrl}`, { cause: err });
  }

  return `✅ ${issueUrl} is successfully updated`;
};
