// ============================================================================
// intu-rhythm — StatsGrid Component
// 2x2 grid of stat cards for the dashboard
// ============================================================================

import React, { useEffect, useState } from 'react';
import { Flame, Clock, BarChart3, Activity } from 'lucide-react';
import './StatsGrid.css';

interface StatsGridProps {
  streak: number;
  totalMinutes: number;
  avgCoherence: number;
  totalSessions: number;
}

// Animated count-up component
const CountUp: React.FC<{ end: number; suffix?: string; decimals?: number }> = ({
  end,
  suffix = '',
  decimals = 0,
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const duration = 1000; // 1 second
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * end);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end]);

  const formatted = decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toString();

  return <>{formatted}{suffix}</>;
};

const StatsGrid: React.FC<StatsGridProps> = ({
  streak,
  totalMinutes,
  avgCoherence,
  totalSessions,
}) => {
  const totalHours = totalMinutes / 60;

  const stats = [
    {
      icon: Flame,
      value: streak,
      label: 'Day Streak',
      color: 'var(--amber-400)',
      suffix: '',
      decimals: 0,
    },
    {
      icon: Clock,
      value: totalHours,
      label: 'Total Time',
      color: 'var(--cyan-400)',
      suffix: 'h',
      decimals: 1,
    },
    {
      icon: BarChart3,
      value: avgCoherence,
      label: 'Avg Coherence',
      color: 'var(--emerald-400)',
      suffix: '%',
      decimals: 0,
    },
    {
      icon: Activity,
      value: totalSessions,
      label: 'Sessions',
      color: 'var(--violet-400)',
      suffix: '',
      decimals: 0,
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="stats-card glass-card"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="stats-icon" style={{ color: stat.color }}>
              <Icon size={18} />
            </div>
            <div className="stats-value" style={{ color: stat.color }}>
              <CountUp end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
            </div>
            <div className="stats-label">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsGrid;
