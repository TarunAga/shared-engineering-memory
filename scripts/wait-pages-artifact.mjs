// Upload completion can precede artifact metadata visibility. Do not publish an
// absent or ambiguous artifact, and never log the ephemeral workflow credential.
const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository, GITHUB_RUN_ID: runId, PAGES_ARTIFACT_NAME: name } = process.env;
if (!token || !repository || !runId || !name) throw new Error('Required workflow artifact configuration missing.');
for (let attempt = 0; attempt < 12; attempt++) {
  const response = await fetch(`https://api.github.com/repos/${repository}/actions/runs/${runId}/artifacts?per_page=100`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Cache-Control': 'no-cache' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Artifact metadata lookup failed with HTTP ${response.status}.`);
  const result = await response.json();
  const matches = result.artifacts.filter(artifact => artifact.name === name && !artifact.expired);
  if (matches.length > 1) throw new Error('Ambiguous Pages artifact; refusing publication.');
  if (matches.length === 1) { console.log('Exactly one uploaded Pages artifact is ready.'); process.exit(0); }
  if (attempt < 11) await new Promise(resolve => setTimeout(resolve, 5000));
}
throw new Error('Uploaded Pages artifact did not become visible within the readiness window.');
