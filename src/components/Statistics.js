import React from 'react';
import './Statistics.css';

function Statistics({ stats }) {
  const fraudPercentage = stats.total > 0 
    ? ((stats.fraud / stats.total) * 100).toFixed(1) 
    : 0;

  return (
    <div className="statistics">
      <div className="stat-card">
        <div className="stat-value">{stats.total}</div>
        <div className="stat-label">Total Transactions</div>
      </div>
      <div className="stat-card fraud">
        <div className="stat-value">{stats.fraud}</div>
        <div className="stat-label">Fraudulent</div>
        <div className="stat-sub">{fraudPercentage}%</div>
      </div>
      <div className="stat-card valid">
        <div className="stat-value">{stats.valid}</div>
        <div className="stat-label">Valid</div>
      </div>
      <div className="stat-card amount">
        <div className="stat-value">₹{(stats.totalAmount / 100000).toFixed(1)}L</div>
        <div className="stat-label">Total Amount</div>
      </div>
    </div>
  );
}

export default Statistics;