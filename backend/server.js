const express = require('express');
const mysql = require('mysql2');
const app = express();
const ENV_NAME = process.env.APP_ENV || 'dev';
const PORT = process.env.PORT || 3001;
app.get('/api/status', (req, res) => {
 res.json({ service: 'AegisPay Settlement', environment: ENV_NAME, port: PORT, message: `hello farhan` });
});
app.listen(PORT, () => console.log(`Running ${ENV_NAME} on ${PORT}`));
