import React, { useEffect, useRef } from 'react';
import './TransactionFeed.css';
import config from '../config/api.config';

function TransactionFeed({ transactions, addTransaction }) {
  const ws = useRef(null);

  useEffect(() => {
    // Connect to WebSocket
    ws.current = new WebSocket(`${config.FRAUD_DETECTION_WS_URL}/ws/transactions`);

    ws.current.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.current.onmessage = (event) => {
      try {
        const transaction = JSON.parse(event.data);
        addTransaction(transaction);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.current.onclose = () => {
      console.log('WebSocket disconnected');
    };

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [addTransaction]);

  return (
    <div className="transaction-feed">
      <h2>📡 Live Transaction Feed</h2>
      <div className="feed-container">
        {transactions.length === 0 ? (
          <div className="empty-feed">
            <p>Waiting for transactions...</p>
            <small>Upload a JSON file to start monitoring</small>
          </div>
        ) : (
          transactions.map((txn, index) => (
            <div 
              key={`${txn.transactionId}-${index}`} 
              className={`transaction-item ${txn.status.toLowerCase()}`}
            >
              <div className="txn-header">
                <span className="txn-id">{txn.transactionId}</span>
                <span className={`txn-status ${txn.status.toLowerCase()}`}>
                  {txn.status}
                </span>
              </div>
              <div className="txn-details">
                <span>User: {txn.userId}</span>
                <span>Amount: ₹{txn.amount.toLocaleString()}</span>
                <span>Location: {txn.location}</span>
              </div>
              {txn.flags && txn.flags.length > 0 && (
                <div className="txn-flags">
                  {txn.flags.map((flag, i) => (
                    <span key={i} className="flag">⚠️ {flag}</span>
                  ))}
                </div>
              )}
              <div className="txn-time">
                {new Date(txn.processedAt).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TransactionFeed;