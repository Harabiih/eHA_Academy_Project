/**
 * StatsCard.jsx - Dashboard Statistics Card Component
 * 
 * Reusable card component for displaying key metrics on the dashboard.
 * Provides visual representation of important inventory statistics.
 * 
 * Features:
 * - Icon display with custom color
 * - Label and value display
 * - Hover animation effects
 * - Color-coded left border
 */

import React from 'react';

/**
 * StatsCard Component
 * 
 * @param {Object} props - Component props
 * @param {React.Component} props.icon - Lucide icon component to display
 * @param {string} props.label - Descriptive label for the statistic
 * @param {string|number} props.value - The statistic value to display
 * @param {string} props.color - Hex color code for theming
 */
export default function StatsCard({ icon: Icon, label, value, color }) {
  return (
    <div 
      className="stats-card" 
      style={{ borderLeftColor: color }}
    >
      {/* Icon Container */}
      <div 
        className="stats-icon" 
        style={{ background: `${color}15` }} // 15 is 8.5% opacity in hex
      >
        <Icon size={24} style={{ color }} />
      </div>

      {/* Content Container */}
      <div className="stats-content">
        <div className="stats-label">{label}</div>
        <div className="stats-value">{value}</div>
      </div>
    </div>
  );
}