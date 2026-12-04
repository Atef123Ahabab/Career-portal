const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');

function applySecurity(app) {
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(mongoSanitize());
  app.use(hpp());
  // CORS whitelist — only allow your frontend
  const allowedOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
  });
}
module.exports = applySecurity;
