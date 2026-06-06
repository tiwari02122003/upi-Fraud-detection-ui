import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

function Dashboard({ transactions }) {
  const fraudCount = transactions.filter(t => t.status === 'FRAUD').length;
  const validCount = transactions.filter(t => t.status === 'VALID').length;

  const pieData = [
    { name: 'Valid', value: validCount },
    { name: 'Fraud', value: fraudCount }
  ];

  const COLORS = ['#27ae60', '#e74c3c'];

  // Group by merchant category
  const categoryData = transactions.reduce((acc, txn) => {
    const category = txn.merchantCategory || 'Unknown';
    if (!acc[category]) {
      acc[category] = { category, fraud: 0, valid: 0, total: 0 };
    }
    if (txn.status === 'FRAUD') {
      acc[category].fraud++;
    } else {
      acc[category].valid++;
    }
    acc[category].total++;
    return acc;
  }, {});

  const barData = Object.values(categoryData).slice(0, 8);

  return (
    <div className="dashboard">
      <div className="chart-container">
        <h3>Fraud Distribution</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3>Transactions by Category</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="valid" fill="#27ae60" name="Valid" />
            <Bar dataKey="fraud" fill="#e74c3c" name="Fraud" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;