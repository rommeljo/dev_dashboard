// components/TeamTable.jsx
import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const COLS = [
  { key: 'name', label: 'Contributor' },
  { key: 'commits', label: 'Commits' },
  { key: 'prs', label: 'PRs' },
  { key: 'reviews', label: 'Reviews' },
  { key: 'mergeRate', label: 'Merge Rate' },
];

const MergeBar = ({ value }) => (
  <div className="merge-bar">
    <div className="merge-bar__fill" style={{ width: `${value}%` }} />
    <span>{value}%</span>
  </div>
);

const SortIcon = ({ column, sortKey, sortDir }) => {
  if (column !== sortKey) return <ChevronUp size={12} style={{ opacity: 0.25 }} />;
  return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
};

const TeamTable = ({ data }) => {
  const [sortKey, setSortKey] = useState('commits');
  const [sortDir, setSortDir] = useState('desc');

  const handleSort = (key) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sorted = [...data].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    const cmp = typeof aVal === 'string' ? aVal.localeCompare(bVal) : aVal - bVal;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <h3 className="chart-card__title">Team Activity</h3>
      </div>
      <div className="table-wrapper">
        <table className="team-table">
          <thead>
            <tr>
              {COLS.map((col) => (
                <th key={col.key} onClick={() => handleSort(col.key)} className="team-table__th">
                  {col.label}
                  <SortIcon column={col.key} sortKey={sortKey} sortDir={sortDir} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((member) => (
              <tr key={member.id} className="team-table__row">
                <td>
                  <div className="member-cell">
                    <div className="member-avatar">
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="member-name">{member.name}</p>
                      <p className="member-role">{member.role}</p>
                    </div>
                  </div>
                </td>
                <td>{member.commits}</td>
                <td>{member.prs}</td>
                <td>{member.reviews}</td>
                <td><MergeBar value={member.mergeRate} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamTable;
