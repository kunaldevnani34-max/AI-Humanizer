# 🏗️ Architecture & Design Document

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                          │
│  ┌────────────────────────────────────────────────────────┐    │
│  │            React Frontend (Vite + TypeScript)           │    │
│  │                                                          │    │
│  │  • TipTap Editor      • Toast Notifications             │    │
│  │  • JWT Auth Context   • History Management              │    │
│  │  • Axios Client       • Responsive UI                   │    │
│  └────────────────────┬───────────────────────────────────┘    │
└─────────────────────────┼─────────────────────────────────────┘
                          │ HTTPS
                          │ (REST API)
┌─────────────────────────▼─────────────────────────────────────┐
│                   Express Backend (Node.js)                    │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                  API Routes & Controllers                 │ │
│  │  • /api/auth       • /api/humanize    • /api/history    │ │
│  └────────┬──────────────────┬─────────────────┬────────────┘ │
│           │                  │                  │              │
│  ┌────────▼────────┐ ┌──────▼────────┐ ┌──────▼─────────┐   │
│  │  Auth Service   │ │  AI Service   │ │ History Service│   │
│  │  • JWT tokens   │ │  • Gemini API │ │ • CRUD ops     │   │
│  │  • bcrypt hash  │ │  • REST calls │ │ • User history │   │
│  └────────┬────────┘ └───────┬───────┘ └───────┬────────┘   │
│           │                  │                  │              │
│           └──────────────────┼──────────────────┘              │
│                              │                                 │
│  ┌──────────────────────────▼──────────────────────────────┐ │
│  │                     Prisma ORM                           │ │
│  │  • Type-safe queries  • Migrations  • Schema management │ │
│  └──────────────────────────┬──────────────────────────────┘ │
└─────────────────────────────┼─────────────────────────────────┘
                              │ SQL
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│              Supabase PostgreSQL Database                      │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  Tables:                                                  │ │
│  │  • User (id, email, passwordHash, name, createdAt)       │ │
│  │  • RewriteHistory (id, originalText, humanizedText, ...) │ │
│  └──────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────┘

                              External Services
┌─────────────────────────────────────────────────────────────────┐
│                     Google Gemini API                           │
│  • Text Generation    • Multiple Models    • REST API          │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. User Authentication Flow

```
User Input (Email/Password)
    │
    ▼
Frontend Auth Form
    │
    ▼
POST /api/auth/signup or /api/auth/login
    │
    ▼
Auth Controller
    │
    ▼
Auth Service
    │   ├─► Hash password (bcrypt)
    │   └─► Generate JWT token
    ▼
Prisma → PostgreSQL
    │
    ▼
JWT Token Returned
    │
    ▼
Stored in localStorage
    │
    ▼
Included in future requests (Authorization header)
```

### 2. Text Humanization Flow

```
User Input (AI Text + Tone + Intensity)
    │
    ▼
Frontend Editor (TipTap)
    │
    ▼
POST /api/humanize
    │
    ▼
Auth Middleware (verify JWT)
    │
    ▼
Humanize Controller
    │
    ▼
AI Service
    │   ├─► Build system prompt
    │   └─► Call Gemini API (REST)
    ▼
Google Gemini API
    │   ├─► Generate humanized text
    │   └─► Return response
    ▼
Save to History (if user logged in)
    │
    ▼
Prisma → PostgreSQL
    │
    ▼
Return humanized text to frontend
    │
    ▼
Display in Output Panel with diff view
```

### 3. History Management Flow

```
User Clicks History Button
    │
    ▼
GET /api/history
    │
    ▼
Auth Middleware
    │
    ▼
History Controller
    │
    ▼
History Service
    │
    ▼
Prisma Query (filtered by userId)
    │
    ▼
PostgreSQL returns records
    │
    ▼
Display in History Drawer
    │
    ▼
User can:
    ├─► View past humanizations
    ├─► Load into editor
    └─► Delete items
```

---

## 📂 Project Structure

```
ai-humanizer/
├── client/                          # Frontend (React + Vite)
│   ├── public/
│   ├── src/
│   │   ├── api/                    # API service layer
│   │   │   ├── authApi.ts         # Auth endpoints
│   │   │   ├── axiosInstance.ts   # HTTP client config
│   │   │   ├── historyApi.ts      # History endpoints
│   │   │   └── humanizeApi.ts     # Humanize endpoints
│   │   ├── components/            # React components
│   │   │   ├── auth/              # Auth modal
│   │   │   ├── editor/            # Input/Output panels
│   │   │   ├── history/           # History drawer
│   │   │   └── layout/            # Navbar, Footer, etc.
│   │   ├── context/               # React Context
│   │   │   └── AuthContext.tsx    # Auth state management
│   │   ├── pages/                 # Page components
│   │   │   └── HomePage.tsx       # Main application page
│   │   ├── types/                 # TypeScript types
│   │   ├── App.tsx                # Root component
│   │   ├── index.css              # Global styles
│   │   └── main.tsx               # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/                          # Backend (Express + TypeScript)
│   ├── prisma/
│   │   └── schema.prisma           # Database schema
│   ├── src/
│   │   ├── config/                # Configuration files
│   │   │   ├── gemini.ts          # Gemini client setup
│   │   │   └── prisma.ts          # Prisma client
│   │   ├── controllers/           # Route handlers
│   │   │   ├── auth.controller.ts
│   │   │   ├── history.controller.ts
│   │   │   └── humanize.controller.ts
│   │   ├── middlewares/           # Express middlewares
│   │   │   ├── auth.middleware.ts    # JWT verification
│   │   │   ├── error.middleware.ts   # Error handler
│   │   │   ├── rateLimit.middleware.ts
│   │   │   └── validate.middleware.ts
│   │   ├── routes/                # API routes
│   │   │   ├── auth.routes.ts
│   │   │   ├── history.routes.ts
│   │   │   ├── humanize.routes.ts
│   │   │   └── index.ts           # Route aggregator
│   │   ├── services/              # Business logic
│   │   │   ├── ai.service.ts      # Gemini API calls
│   │   │   ├── auth.service.ts    # Auth logic
│   │   │   └── history.service.ts # History CRUD
│   │   ├── types/                 # TypeScript types
│   │   ├── utils/                 # Utilities
│   │   │   └── appError.ts        # Error class
│   │   ├── validators/            # Request validation
│   │   │   ├── auth.validator.ts
│   │   │   └── humanize.validator.ts
│   │   ├── app.ts                 # Express app setup
│   │   └── index.ts               # Server entry point
│   ├── .env                        # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
├── ARCHITECTURE.md                  # This file
├── DEPLOYMENT.md                    # Deployment guide
├── DATABASE_SETUP.md                # Database setup guide
├── GET_API_KEY.md                   # API key guide
├── README.md                        # Main documentation
└── .gitignore
```

---

## 🔐 Security Architecture

### Authentication & Authorization

**JWT (JSON Web Tokens):**
```
1. User logs in with email/password
2. Backend validates credentials
3. Backend generates JWT with user ID payload
4. Frontend stores JWT in localStorage
5. Frontend sends JWT in Authorization header
6. Backend verifies JWT on protected routes
7. Backend extracts userId from token
```

**Password Security:**
- Passwords hashed with bcrypt (salt rounds: 10)
- Never stored or transmitted in plain text
- One-way encryption (cannot be reversed)

**Token Expiration:**
- Default: 7 days (configurable)
- User must re-login after expiration
- No refresh token mechanism (can be added)

### API Security Layers

```
Incoming Request
    │
    ▼
1. CORS Check (only allowed origins)
    │
    ▼
2. Rate Limiting (max requests per IP)
    │
    ▼
3. Helmet Security Headers
    │
    ▼
4. Request Validation (Zod schemas)
    │
    ▼
5. JWT Authentication (protected routes)
    │
    ▼
6. Authorization Check (user owns resource)
    │
    ▼
7. Business Logic
    │
    ▼
8. Response
```

### Database Security

- **SQL Injection Prevention**: Prisma parameterized queries
- **Connection Security**: SSL/TLS encrypted connections
- **Access Control**: Supabase row-level security (optional)
- **Backup Strategy**: Supabase automatic backups

---

## 🎯 Tech Stack Rationale

### Frontend

**React 18**
- ✅ Industry standard
- ✅ Large ecosystem
- ✅ Strong TypeScript support
- ✅ Virtual DOM performance

**Vite**
- ✅ Fast HMR (Hot Module Replacement)
- ✅ Optimized builds
- ✅ Native ESM support
- ✅ Better than Create React App

**TailwindCSS**
- ✅ Utility-first (fast development)
- ✅ Responsive by default
- ✅ Small production bundle
- ✅ No CSS conflicts

**TipTap Editor**
- ✅ Rich text editing
- ✅ Extensible
- ✅ Modern API
- ✅ Better than Quill/Draft.js

### Backend

**Node.js + Express**
- ✅ JavaScript full-stack
- ✅ Huge ecosystem (npm)
- ✅ Non-blocking I/O
- ✅ Easy deployment

**TypeScript**
- ✅ Type safety
- ✅ Better IDE support
- ✅ Catch bugs early
- ✅ Self-documenting code

**Prisma ORM**
- ✅ Type-safe database access
- ✅ Auto-generated types
- ✅ Migration system
- ✅ Better than Sequelize/TypeORM

**PostgreSQL**
- ✅ ACID compliance
- ✅ Relational data model
- ✅ Full-text search
- ✅ JSON support

### External Services

**Google Gemini API**
- ✅ Latest AI model
- ✅ Fast response times
- ✅ Cost-effective
- ✅ Better than OpenAI for this use case

**Supabase**
- ✅ Free PostgreSQL hosting
- ✅ Automatic backups
- ✅ Dashboard for management
- ✅ Easy scaling

---

## 📊 Database Schema Design

### User Table
```prisma
model User {
  id           Int      @id @default(autoincrement())
  name         String
  email        String   @unique
  passwordHash String
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  histories    RewriteHistory[]
}
```

**Design Decisions:**
- `email` is unique (one account per email)
- `passwordHash` never stores plain passwords
- `updatedAt` tracks profile changes
- One-to-many with RewriteHistory

### RewriteHistory Table
```prisma
model RewriteHistory {
  id            Int      @id @default(autoincrement())
  originalText  String
  humanizedText String
  tone          String
  intensity     Int
  wordCount     Int
  createdAt     DateTime @default(now())
  userId        Int
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId, createdAt])
}
```

**Design Decisions:**
- Stores both original and humanized text (for diff view)
- `tone` and `intensity` saved for history context
- `wordCount` for analytics
- Composite index on `userId + createdAt` for fast queries
- `onDelete: Cascade` deletes history when user deleted

---

## 🚀 Performance Optimizations

### Frontend
- **Code Splitting**: Vite automatically chunks code
- **Lazy Loading**: Components loaded on demand
- **Debounced Search**: Prevents excessive API calls
- **Optimistic Updates**: UI updates before API response
- **Memoization**: React.memo for expensive components

### Backend
- **Connection Pooling**: Prisma manages DB connections
- **Response Compression**: gzip middleware
- **Rate Limiting**: Prevents API abuse
- **Indexed Queries**: Database indexes on frequent queries
- **Error Caching**: Prevents repeated failed requests

### Database
- **Indexes**: `userId + createdAt` for history queries
- **Pagination**: Limit 50 records per page
- **Selective Fields**: Only query needed columns
- **Connection Limits**: Max 10 connections

---

## 📈 Scalability Considerations

### Current Limits (Free Tier)
- **Backend**: 512 MB RAM, 0.1 CPU
- **Database**: 500 MB storage, 2 GB bandwidth
- **Frontend**: 100 GB bandwidth
- **API Calls**: Limited by rate limiter (100 req/15min)

### Scaling Strategy

**When to Scale:**
- 1,000+ users → Upgrade Render to Starter
- 10,000+ users → Consider load balancing
- 50,000+ users → Microservices architecture

**Vertical Scaling:**
1. Upgrade Render plan (more CPU/RAM)
2. Upgrade Supabase plan (more storage)
3. Increase rate limits

**Horizontal Scaling:**
1. Add Redis for session management
2. Use CDN for static assets
3. Add read replicas for database
4. Implement caching layer

---

Made with ❤️ by [Kunal Devnani](https://www.linkedin.com/in/kunal-devnani-2725273a6/)
