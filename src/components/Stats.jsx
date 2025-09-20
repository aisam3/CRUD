import React from 'react';
import { CheckCircle, Clock, AlertTriangle, BarChart3 } from 'lucide-react';
import '../styles/Stats.css';

function Stats({ stats }) {
  const statItems = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: BarChart3,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      label: 'In Progress',
      value: stats.pending,
      icon: Clock,
      color: 'orange',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      label: 'High Priority',
      value: stats.highPriority,
      icon: AlertTriangle,
      color: 'red',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600'
    }
  ];

  return (
    <div className="stats-container">
      <div className="stats-grid">
        {statItems.map((item, index) => (
          <div key={index} className={`stat-card ${item.color}`}>
            <div className={`stat-icon ${item.bgColor}`}>
              <item.icon className={`icon ${item.iconColor}`} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stats;