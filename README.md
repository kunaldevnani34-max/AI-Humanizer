# AI Text Humanizer

> Transform robotic AI-generated text into natural, human-like writing with customizable tones and intensity levels.

**📧 Contact:** [kunaldevnani34@gmail.com](mailto:kunaldevnani34@gmail.com)  
**💼 LinkedIn:** [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)

---

## 🌟 Features

- 🤖 **AI-Powered Transformation** - Uses Google Gemini 1.5 Flash for intelligent text rewriting
- 🎨 **Multiple Writing Tones** - Casual, Conversational, Formal, and Academic
- ⚡ **Adjustable Intensity** - Light, Medium, or Strong rewriting strength
- ✍️ **Rich Text Editor** - TipTap editor with bold, italic, lists, and more
- 🔄 **Diff View** - See exactly what changed with before/after comparison
- 🎉 **Toast Notifications** - Instant feedback for all actions
- ⌨️ **Keyboard Shortcuts** - `Ctrl+Enter` to humanize, `Ctrl+K` to clear
- 📋 **Copy & Download** - One-click copy to clipboard or download as .txt file
- 🔐 **JWT Authentication** - Secure user accounts with encrypted passwords
- 💾 **History Management** - Save, browse, and reload past transformations
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

---
## 🚀 Live Demo

- **Frontend (Vercel):** https://ai-humanizer-git-main-kunal-23bb.vercel.app/
- **Backend (Render): https://ai-humanizer-2-pvcr.onrender.com

---

## 🏗️ Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│  React Frontend │  HTTPS  │ Express Backend │   SQL   │   PostgreSQL    │
│   (Vercel)      │◄───────►│    (Render)     │◄───────►│   (Supabase)    │
│                 │         │                 │         │                 │
│ • TipTap Editor │         │ • JWT Auth      │         │ • User Data     │
│ • Toast UI      │         │ • Prisma ORM    │         │ • History Log   │
│ • Auth Context  │         │ • Rate Limiting │         │ • Secure        │
└─────────────────┘         └────────┬────────┘         └─────────────────┘
                                     │
                                     │ REST API
                                     ▼
                            ┌─────────────────┐
                            │  Google Gemini  │
                            │      API        │
                            │                 │
                            │ • Text AI       │
                            │ • 1.5 Flash     │
                            └─────────────────┘
```

**[📖 View Full Architecture](./ARCHITECTURE.md)**

---

## 🛠️ Tech Stack

**Frontend:** React 18, TypeScript, Vite, TailwindCSS, TipTap, React Hot Toast  
**Backend:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, JWT  
**External:** Google Gemini API, Supabase (Database), Render (Backend), Vercel (Frontend)

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database (Supabase)
- Google Gemini API key

### Quick Start

**1. Clone & Install**
```bash
git clone https://github.com/YOUR_USERNAME/ai-humanizer.git
cd ai-humanizer

# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

**2. Configure Backend** (`server/.env`)
```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_long_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-1.5-flash
```

**3. Configure Frontend** (`client/.env`)
```env
VITE_API_URL=http://localhost:5000
```

**4. Setup Database**
```bash
cd server
npx prisma db push
```

**5. Run Development Servers**
```bash
# Backend (from server folder)
npm run dev

# Frontend (from client folder)
npm run dev
```

**6. Open** `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/health` | Check API status | No |
| POST | `/api/auth/signup` | Create account | No |
| POST | `/api/auth/login` | Login | No |
| POST | `/api/humanize` | Transform text | Optional |
| GET | `/api/history` | Get user history | Yes |
| DELETE | `/api/history/:id` | Delete history item | Yes |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Enter` | Humanize the text |
| `Ctrl + K` | Clear input text |
| `Esc` | Close modals |

---

## 🚀 Deployment

### Backend (Render)
1. Connect GitHub repository
2. Set Root Directory: `server`
3. Build Command: `npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
4. Start Command: `npm start`
5. Add environment variables

### Frontend (Vercel)
1. Connect GitHub repository
2. Set Root Directory: `client`
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Add `VITE_API_URL` environment variable

**[� Detailed Deployment Guide](./DEPLOYMENT.md)**

---

## 📂 Project Structure

```
ai-humanizer/
├── client/              # React frontend
│   ├── src/
│   │   ├── api/        # API services
│   │   ├── components/ # React components
│   │   ├── context/    # Auth context
│   │   └── pages/      # Pages
│   └── package.json
│
├── server/              # Express backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   └── services/
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
└── Documentation files
```

---

## 🔒 Security Features

- ✅ Password hashing (bcrypt)
- ✅ JWT authentication
- ✅ Rate limiting (100 req/15 min)
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Input validation (Zod)
- ✅ SQL injection prevention

---

## � License

This project is licensed under the MIT License.

**Copyright © 2024 Kunal Devnani. All rights reserved.**

---

