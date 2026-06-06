import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './Summary.css';

function Summary({ transactions }) {
  // Calculate metrics
  const totalTransactions = transactions.length;
  const fraudTransactions = transactions.filter(t => t.status === 'FRAUD').length;
  const validTransactions = transactions.filter(t => t.status === 'VALID').length;
  
  const totalAmount = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
  const fraudAmount = transactions
    .filter(t => t.status === 'FRAUD')
    .reduce((sum, t) => sum + (t.amount || 0), 0);
  const validAmount = transactions
    .filter(t => t.status === 'VALID')
    .reduce((sum, t) => sum + (t.amount || 0), 0);
  
  const fraudPercentage = totalTransactions > 0 
    ? ((fraudTransactions / totalTransactions) * 100).toFixed(1) 
    : 0;
  
  const avgTransactionAmount = totalTransactions > 0 
    ? (totalAmount / totalTransactions).toFixed(0) 
    : 0;

  // Pie chart data
  const pieData = [
    { name: 'Valid Transactions', value: validTransactions, amount: validAmount },
    { name: 'Fraud Transactions', value: fraudTransactions, amount: fraudAmount }
  ];

  const COLORS = ['#27ae60', '#e74c3c'];

  // Custom tooltip for pie chart
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{data.name}</p>
          <p className="tooltip-value">Count: {data.value}</p>
          <p className="tooltip-amount">Amount: ₹{data.amount.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  // Render custom label for pie chart
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="pie-label"
      >
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    );
  };

  return (
    <div className="summary-container">
      <h2>📊 Transaction Analysis Summary</h2>
      
      <div className="summary-metrics">
        <div className="metric-card total">
          <div className="metric-icon">📝</div>
          <div className="metric-content">
            <div className="metric-value">{totalTransactions}</div>
            <div className="metric-label">Total Transactions</div>
          </div>
        </div>

        <div className="metric-card fraud">
          <div className="metric-icon">⚠️</div>
          <div className="metric-content">
            <div className="metric-value">{fraudTransactions}</div>
            <div className="metric-label">Fraud Transactions</div>
            <div className="metric-sub">{fraudPercentage}% of total</div>
          </div>
        </div>

        <div className="metric-card valid">
          <div className="metric-icon">✅</div>
          <div className="metric-content">
            <div className="metric-value">{validTransactions}</div>
            <div className="metric-label">Valid Transactions</div>
            <div className="metric-sub">{(100 - fraudPercentage)}% of total</div>
          </div>
        </div>

        <div className="metric-card amount-total">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <div className="metric-value">₹{totalAmount.toLocaleString()}</div>
            <div className="metric-label">Total Amount</div>
            <div className="metric-sub">Avg: ₹{avgTransactionAmount}</div>
          </div>
        </div>

        <div className="metric-card amount-fraud">
          <div className="metric-icon">🔴</div>
          <div className="metric-content">
            <div className="metric-value">₹{fraudAmount.toLocaleString()}</div>
            <div className="metric-label">Fraud Amount</div>
            <div className="metric-sub">
              {totalAmount > 0 ? ((fraudAmount / totalAmount) * 100).toFixed(1) : 0}% of total
            </div>
          </div>
        </div>

        <div className="metric-card amount-valid">
          <div className="metric-icon">🟢</div>
          <div className="metric-content">
            <div className="metric-value">₹{validAmount.toLocaleString()}</div>
            <div className="metric-label">Valid Amount</div>
            <div className="metric-sub">
              {totalAmount > 0 ? ((validAmount / totalAmount) * 100).toFixed(1) : 0}% of total
            </div>
          </div>
        </div>
      </div>

      <div className="summary-charts">
        <div className="pie-chart-container">
          <h3>Transaction Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry) => {
                  const { payload } = entry;
                  return (
                    <span style={{ color: '#333', fontSize: '14px' }}>
                      {value}: {payload.value} transactions
                    </span>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="amount-chart-container">
          <h3>Amount Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={120}
                fill="#8884d8"
                dataKey="amount"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value, entry) => {
                  const { payload } = entry;
                  return (
                    <span style={{ color: '#333', fontSize: '14px' }}>
                      {value}: ₹{payload.amount.toLocaleString()}
                    </span>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Summary;