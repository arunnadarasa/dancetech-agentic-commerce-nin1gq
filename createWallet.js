require('dotenv').config();
const https = require('https');

const PRIVY_API_URL = 'https://api.privy.io/v1/wallets';
const AUTH = Buffer.from(`${process.env.PRIVY_APP_ID}:${process.env.PRIVY_APP_SECRET}`).toString('base64');

const options = {
  method: 'POST',
  headers: {
    'Authorization': `Basic ${AUTH}`,
    'Content-Type': 'application/json'
  }
};

const walletPolicy = {
  permissions: [
    {
      condition: {
        method: 'eth_sendTransaction'
      },
      type: 'rateLimit',
      limit: {
        amount: '0.1',
        period: 'daily'
      }
    }
  ]
};

const req = https.request(PRIVY_API_URL, options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      if (response.address) {
        console.log(`Wallet created successfully! Address: ${response.address}`);
      } else {
        console.error('Error creating wallet:', response);
      }
    } catch (err) {
      console.error('Failed to parse response:', err.message);
    }
  });
});

req.on('error', error => {
  console.error('Request error:', error.message);
});

req.write(JSON.stringify(walletPolicy));
req.end();