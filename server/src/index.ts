import "dotenv/config";

// Fix for SSL certificate verification issues with corporate proxies/firewalls
// Only disable in development - in production, proper certificates should be used
if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
  console.log('⚠️  SSL verification disabled for development (Gemini API fix)');
}

import app from "./app";

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`AI Humanizer server listening on http://localhost:${PORT}`);
});
