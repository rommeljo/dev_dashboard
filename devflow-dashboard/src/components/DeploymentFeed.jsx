// components/DeploymentFeed.jsx
import React from 'react';
import { CheckCircle2, XCircle, Loader2, Server } from 'lucide-react';

const StatusIcon = ({ status }) => {
  switch (status) {
    case 'success': return <CheckCircle2 size={16} className="deploy-icon deploy-icon--success" />;
    case 'failed': return <XCircle size={16} className="deploy-icon deploy-icon--failed" />;
    case 'running': return <Loader2 size={16} className="deploy-icon deploy-icon--running deploy-icon--spin" />;
    default: return null;
  }
};

const EnvBadge = ({ env }) => (
  <span className={`env-badge env-badge--${env}`}>{env}</span>
);

const DeploymentFeed = ({ deployments }) => (
  <div className="chart-card">
    <div className="chart-card__header">
      <h3 className="chart-card__title">Recent Deployments</h3>
      <Server size={16} className="chart-card__header-icon" />
    </div>
    <ul className="deploy-list">
      {deployments.map((d) => (
        <li key={d.id} className="deploy-item">
          <StatusIcon status={d.status} />
          <div className="deploy-item__body">
            <div className="deploy-item__top">
              <span className="deploy-item__repo">{d.repo}</span>
              <EnvBadge env={d.env} />
            </div>
            <div className="deploy-item__meta">
              <code className="deploy-item__commit">{d.commit}</code>
              <span>·</span>
              <span>{d.duration}</span>
              <span>·</span>
              <span className="deploy-item__time">{d.timestamp}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default DeploymentFeed;
