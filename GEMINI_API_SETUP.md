# Gemini API configuration

Keep API credentials outside source control. Add your key to the local `server/.env` file:

```env
GEMINI_API_KEY=replace_me
GEMINI_MODEL=gemini-3.5-flash-lite
```

Never commit a real credential. Use a secret manager for deployed environments.
