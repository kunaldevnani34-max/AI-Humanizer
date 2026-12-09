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

## 📄 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture and design
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment guide
- **[DATABASE_SETUP.md](./DATABASE_SETUP.md)** - Database setup
- **[GET_API_KEY.md](./GET_API_KEY.md)** - API key guide

---

## � License

This project is licensed under the MIT License.

**Copyright © 2024 Kunal Devnani. All rights reserved.**

---

## 👨‍💻 Author

**Kunal Devnani**

- 📧 Email: [kunaldevnani34@gmail.com](mailto:kunaldevnani34@gmail.com)
- 💼 LinkedIn: [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)

---

Made with ❤️ by [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)

## 🌟 Features

### Core Functionality
- 🤖 **AI-Powered Transformation** - Uses Google Gemini 1.5 Flash for intelligent text rewriting
- 🎨 **Multiple Writing Tones** - Casual, Conversational, Formal, and Academic
- ⚡ **Adjustable Intensity** - Light, Medium, or Strong rewriting strength
- ✍️ **Rich Text Editor** - TipTap editor with bold, italic, lists, and more
- 📊 **Real-Time Stats** - Live word and character count with limit warnings
- 🔄 **Diff View** - See exactly what changed with before/after comparison

### User Experience
- 🎉 **Toast Notifications** - Instant feedback for all actions
- ⌨️ **Keyboard Shortcuts** - `Ctrl+Enter` to humanize, `Ctrl+K` to clear, `Esc` to close modals
- 📋 **Copy & Download** - One-click copy to clipboard or download as .txt file
- 📝 **Sample Text** - Try the tool instantly with pre-loaded examples
- 💾 **History Management** - Save, browse, and reload past transformations (requires login)
- 🔍 **Search History** - Find past humanizations quickly

### Technical Features
- 🔐 **JWT Authentication** - Secure user accounts with encrypted passwords
- 🛡️ **Rate Limiting** - API protection (100 requests per 15 minutes)
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ♿ **Accessible** - WCAG compliant with keyboard navigation
- 🌐 **API Status Indicator** - Real-time backend connection monitoring
- 📊 **Error Handling** - Specific error messages with helpful guidance

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with salt rounds
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Rate Limiting** - 100 requests per 15 minutes
- ✅ **CORS Protection** - Whitelist allowed origins
- ✅ **Helmet Security** - HTTP security headers
- ✅ **Input Validation** - Zod schema validation
- ✅ **SQL Injection Prevention** - Prisma parameterized queries
- ✅ **XSS Protection** - Sanitized inputs/outputs

---

## � Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture and design
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment guide
- **[DATABASE_SETUP.md](./DATABASE_SETUP.md)** - Database setup
- **[GET_API_KEY.md](./GET_API_KEY.md)** - API key guide

---

## 📄 License

This project is licensed under the MIT License.

**Copyright © 2024 Kunal Devnani. All rights reserved.**

---

## 👨‍💻 Author

**Kunal Devnani**

- 📧 Email: [kunaldevnani34@gmail.com](mailto:kunaldevnani34@gmail.com)
- 💼 LinkedIn: [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)

---

Made with ❤️ by [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)

![AI Text Humanizer](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🚀 Features

### Core Functionality
- **AI-Powered Text Transformation** - Convert robotic AI text into natural, human-like writing using Google's Gemini AI
- **Multiple Writing Tones** - Choose from Casual, Conversational, Formal, or Academic tones
- **Intensity Control** - Adjust rewriting strength with Light, Medium, or Strong intensity levels
- **Rich Text Editor** - TipTap editor with formatting tools (bold, italic, lists, undo/redo)
- **Real-Time Character Counter** - Track word and character count with visual warnings near limits
- **Before & After Diff View** - See exactly what changed with highlighted additions and removals

### User Experience
- **Toast Notifications** - Instant feedback for all actions (copy, download, errors, success)
- **Skeleton Loading States** - Smooth loading animations during text processing
- **Keyboard Shortcuts** - Speed up your workflow with keyboard commands
  - `Ctrl+Enter` - Humanize the text
  - `Ctrl+K` - Clear input text
  - `Esc` - Close modals/dialogs
- **Copy & Download** - One-click copy to clipboard or download as .txt file
- **Sample Text** - Try the tool instantly with pre-loaded example text

### Authentication & History
- **User Authentication** - Secure JWT-based login and signup system
- **History Management** - Save and access previous humanizations (requires login)
- **History Drawer** - Easily browse, load, and delete past transformations

### UI/UX Polish
- **Clean Light Theme** - Professional, minimalist design with excellent readability
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **API Status Indicator** - Real-time backend connection status
- **Enhanced Error Handling** - Specific error messages with helpful guidance
- **Scroll to Top Button** - Easy navigation for longer content
- **Favicon & Meta Tags** - Proper SEO and browser tab identification
- **Professional Footer** - Contact information and social links

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **TipTap** for rich text editing
- **React Hot Toast** for notifications
- **Axios** for API requests
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Prisma ORM** with PostgreSQL
- **Google Gemini AI** for text humanization
- **JWT** for authentication
- **Express Rate Limit** for API protection

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (Supabase or local)
- Google Gemini API key

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=your-long-secure-jwt-secret-here
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-1.5-flash
```

4. Run database migrations:
```bash
npx prisma db push
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🔑 Getting API Keys

### Google Gemini API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to your `.env` file

See [GET_API_KEY.md](./GET_API_KEY.md) for detailed instructions.

### Database Setup
1. Create a free PostgreSQL database on [Supabase](https://supabase.com/)
2. Copy the connection string
3. Add it to your `.env` file as `DATABASE_URL`

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for detailed instructions.

## 📱 Usage

1. **Paste your text** - Copy AI-generated or robotic text into the input panel
2. **Choose settings** - Select your desired tone and intensity level
3. **Humanize** - Click the "Humanize" button or press `Ctrl+Enter`
4. **Review results** - See the transformed text with optional diff view
5. **Copy or Download** - Use the output text in your projects

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Enter` | Humanize the text |
| `Ctrl+K` | Clear input text |
| `Esc` | Close modals/dialogs |

## 🔒 Security Features

- JWT-based authentication with secure token storage
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- SQL injection prevention via Prisma ORM

## 📊 Database Schema

```prisma
model User {
  id        Int       @id @default(autoincrement())
  email     String    @unique
  password  String
  name      String?
  createdAt DateTime  @default(now())
  history   History[]
}

model History {
  id             Int      @id @default(autoincrement())
  userId         Int
  originalText   String
  humanizedText  String
  tone           String
  intensity      Int
  wordCount      Int
  createdAt      DateTime @default(now())
  user           User     @relation(fields: [userId], references: [id])
}
```

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── api/           # API service functions
│   │   ├── components/    # React components
│   │   │   ├── auth/      # Authentication components
│   │   │   ├── editor/    # Text editor components
│   │   │   ├── history/   # History drawer
│   │   │   └── layout/    # Navbar, Footer, etc.
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   ├── types/         # TypeScript types
│   │   └── main.tsx       # App entry point
│   └── package.json
│
└── server/                # Backend Express application
    ├── src/
    │   ├── config/        # Configuration files
    │   ├── controllers/   # Route controllers
    │   ├── middlewares/   # Express middlewares
    │   ├── routes/        # API routes
    │   ├── services/      # Business logic
    │   ├── types/         # TypeScript types
    │   ├── utils/         # Utility functions
    │   └── validators/    # Request validators
    ├── prisma/
    │   └── schema.prisma  # Database schema
    └── package.json
```

## 🚀 Deployment

### Backend (Railway/Render)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy from main branch

### Frontend (Vercel/Netlify)
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable: `VITE_API_URL`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

**Copyright © 2024 Kunal Devnani. All rights reserved.**

## 👨‍💻 Author

**Kunal Devnani**
- Email: [kunaldevnani34@gmail.com](mailto:kunaldevnani34@gmail.com)
- LinkedIn: [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)

## 🙏 Acknowledgments

- Google Gemini AI for text processing
- TipTap for the rich text editor
- Supabase for database hosting
- All open-source libraries used in this project

## 📝 Changelog

### Version 1.0.0 (Current)
- ✅ AI-powered text humanization with Gemini
- ✅ User authentication and history management
- ✅ Rich text editor with formatting tools
- ✅ Toast notifications and enhanced error handling
- ✅ Keyboard shortcuts and accessibility features
- ✅ Responsive design with professional UI
- ✅ Copy/download functionality
- ✅ Before/after diff view
- ✅ API status monitoring
- ✅ Footer and help modal

---

Made with ❤️ by [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)
