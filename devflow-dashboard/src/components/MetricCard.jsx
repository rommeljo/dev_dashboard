// components/MetricCard.jsx
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatDelta, deltaDirection } from '../utils/formatters';

const TrendIcon = ({ direction }) => {
  if (direction === 'positive') return <TrendingUp size={14} />;
  if (direction === 'negative') return <TrendingDown size={14} />;
  return <Minus size={14} />;
};

const MetricCard = ({ label, value, delta, period, invertPositive = false, icon: Icon }) => {
  const direction = deltaDirection(delta, invertPositive);

  return (
    <div className={`metric-card metric-card--${direction}`}>
      <div className="metric-card__header">
        <span className="metric-card__label">{label}</span>
        {Icon && <Icon size={18} className="metric-card__icon" />}
      </div>
      <div className="metric-card__value">{value}</div>
      <div className={`metric-card__delta metric-card__delta--${direction}`}>
        <TrendIcon direction={direction} />
        <span>{formatDelta(delta)}</span>
        <span className="metric-card__period">{period}</span>
      </div>
    </div>
  );
};

export default MetricCard;
