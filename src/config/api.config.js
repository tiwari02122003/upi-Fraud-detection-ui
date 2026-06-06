// src/config/api.config.js
const config = {
  development: {
    TRANSACTION_SERVICE_URL: 'http://localhost:8083',
    FRAUD_DETECTION_WS_URL: 'ws://localhost:8084',
  },
  production: {
    TRANSACTION_SERVICE_URL: process.env.REACT_APP_TRANSACTION_SERVICE_URL,
    FRAUD_DETECTION_WS_URL: process.env.REACT_APP_FRAUD_DETECTION_WS_URL,
  }
};

const environment = process.env.NODE_ENV || 'development';

export default config[environment];