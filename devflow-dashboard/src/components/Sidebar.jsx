// components/Sidebar.jsx
import React from 'react';
import { LayoutDashboard, GitPullRequest, Rocket, Users, Settings, Moon, Sun, Code2 } from 'lucide-react';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', id: 'overview' },
  { icon: GitPullRequest, label: 'Repositories', id: 'repositories' },
  { icon: Rocket, label: 'Deployments', id: 'deployments' },
  { icon: Users, label: 'Team', id: 'team' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const Sidebar = ({ activePage, onNavigate, theme, onToggleTheme }) => (
  <aside className="sidebar">
    <div className="sidebar__brand">
      <Code2 size={22} className="sidebar__brand-icon" />
      <span className="sidebar__brand-name">DevFlow</span>
    </div>

    <nav className="sidebar__nav">
      {NAV_ITEMS.map(({ icon: Icon, label, id }) => (
        <button
          key={id}
          className={`sidebar__nav-item ${activePage === id ? 'sidebar__nav-item--active' : ''}`}
          onClick={() => onNavigate(id)}
        >
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>

    <button className="sidebar__theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
    </button>
  </aside>
);

export default Sidebar;
