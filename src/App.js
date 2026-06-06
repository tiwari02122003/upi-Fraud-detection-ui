import React, { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import TransactionFeed from './components/TransactionFeed';
import FileUploader from './components/FileUploader';
import Statistics from './components/Statistics';
import Summary from './components/Summary';  // Add this import
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    fraud: 0,
    valid: 0,
    totalAmount: 0
  });

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev].slice(0, 100));
    setStats(prev => ({
      total: prev.total + 1,
      fraud: transaction.status === 'FRAUD' ? prev.fraud + 1 : prev.fraud,
      valid: transaction.status === 'VALID' ? prev.valid + 1 : prev.valid,
      totalAmount: prev.totalAmount + (transaction.amount || 0)
    }));
  };

  const resetStats = () => {
    setTransactions([]);
    setStats({
      total: 0,
      fraud: 0,
      valid: 0,
      totalAmount: 0
    });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚨 UPI Fraud Detection System</h1>
        <p>Real-time Transaction Monitoring Dashboard</p>
      </header>
      
      <main>
        <FileUploader onUploadSuccess={resetStats} />
        
        {/* Real-time Statistics */}
        <Statistics stats={stats} />
        
        {/* Comprehensive Summary - Shows only when transactions exist */}
        {transactions.length > 0 && <Summary transactions={transactions} />}
        
        <div className="dashboard-container">
          <Dashboard transactions={transactions} />
          <TransactionFeed transactions={transactions} addTransaction={addTransaction} />
        </div>
      </main>
      
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;