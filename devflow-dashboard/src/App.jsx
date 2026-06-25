// App.jsx
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MetricCard from './components/MetricCard';
import ActivityChart from './components/ActivityChart';
import TeamTable from './components/TeamTable';
import DeploymentFeed from './components/DeploymentFeed';
import { useTheme } from './hooks/useTheme';
import { useMetrics } from './hooks/useMetrics';
import { GitCommit, GitPullRequest, Zap, Clock } from 'lucide-react';
import './App.css';

const ICONS = [GitCommit, GitPullRequest, Zap, Clock];
const KPI_INVERT = [false, false, false, true]; // review time: lower is better

function App() {
  const { theme, toggle } = useTheme();
  const [page, setPage] = useState('overview');
  const { loading, error, commitActivity, teamData, deployments, kpis } = useMetrics();

  const kpiEntries = Object.values(kpis);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p>Loading metrics…</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Sidebar activePage={page} onNavigate={setPage} theme={theme} onToggleTheme={toggle} />
      <main className="main">
        <header className="main__header">
          <div>
            <h1 className="main__title">Overview</h1>
            <p className="main__subtitle">Last 30 days · All repositories</p>
          </div>
        </header>

        {error && (
          <div className="error-banner">
            Failed to fetch live data: {error}. Showing cached data.
          </div>
        )}

        <section className="kpi-grid">
          {kpiEntries.map((kpi, i) => (
            <MetricCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              delta={kpi.delta}
              period={kpi.period}
              invertPositive={KPI_INVERT[i]}
              icon={ICONS[i]}
            />
          ))}
        </section>

        <section className="charts-grid">
          <ActivityChart data={commitActivity} />
          <DeploymentFeed deployments={deployments} />
        </section>

        <section className="table-section">
          <TeamTable data={teamData} />
        </section>
      </main>
    </div>
  );
}

export default App;
