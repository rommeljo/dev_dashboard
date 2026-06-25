// utils/mockData.js
// Seeded deterministic mock data — replace with real API calls via useMetrics hook

export const generateCommitActivity = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  return months.map((month, i) => ({
    month,
    commits: Math.floor(120 + Math.sin(i) * 40 + Math.random() * 30),
    prs: Math.floor(18 + Math.cos(i) * 6 + Math.random() * 8),
    reviews: Math.floor(25 + Math.random() * 15),
  }));
};

export const generateTeamData = () => [
  { id: 1, name: 'Amara Osei', role: 'Lead Engineer', commits: 312, prs: 47, reviews: 89, mergeRate: 94 },
  { id: 2, name: 'James Mutua', role: 'Frontend Dev', commits: 228, prs: 31, reviews: 62, mergeRate: 87 },
  { id: 3, name: 'Priya Nair', role: 'Backend Dev', commits: 195, prs: 28, reviews: 54, mergeRate: 91 },
  { id: 4, name: 'Carlos Vega', role: 'DevOps', commits: 143, prs: 19, reviews: 38, mergeRate: 96 },
  { id: 5, name: 'Lena Fischer', role: 'Full Stack', commits: 267, prs: 39, reviews: 71, mergeRate: 89 },
];

export const generateDeployments = () => [
  { id: 1, env: 'production', repo: 'api-gateway', status: 'success', duration: '2m 14s', timestamp: '2 hours ago', commit: 'a3f91b2' },
  { id: 2, env: 'staging', repo: 'web-client', status: 'success', duration: '3m 47s', timestamp: '5 hours ago', commit: 'c8d22f1' },
  { id: 3, env: 'production', repo: 'auth-service', status: 'failed', duration: '1m 08s', timestamp: '1 day ago', commit: 'e14b9a3' },
  { id: 4, env: 'staging', repo: 'data-pipeline', status: 'running', duration: '—', timestamp: 'just now', commit: 'f72c3d8' },
  { id: 5, env: 'production', repo: 'web-client', status: 'success', duration: '3m 52s', timestamp: '2 days ago', commit: 'b91e44c' },
];

export const kpiMetrics = {
  totalCommits: { value: 1145, delta: +12.4, label: 'Total Commits', period: 'vs last month' },
  openPRs: { value: 23, delta: -3, label: 'Open PRs', period: 'vs last week' },
  deployFrequency: { value: '4.2/day', delta: +0.8, label: 'Deploy Frequency', period: 'vs last month' },
  meanTimeToReview: { value: '3h 24m', delta: -18, label: 'Mean Review Time', period: 'vs last month' },
};
