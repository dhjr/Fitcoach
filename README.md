# FitCoach AI 🚀

[Live Demo: fitcoach-chi.vercel.app](https://fitcoach-chi.vercel.app)

FitCoach AI is a premium, AI-powered workout tracker designed to give you the motivation of a personal trainer with the convenience of a modern web app. Log your workouts, track your progress, and get real-time AI insights to keep you moving.

## ✨ Features

- **Workout logging**: Quick-entry form for activities (Running, Yoga, Cycling, Gym, Swimming, etc.).
- **Real-time Stats Dashboards**: Track your streak, weekly volume, and total workout minutes instantly.
- **AI Motivational Nudge**: Personalized encouragement based on your actual performance data (powered by Groq).
- **Coach AI Chatbot**: A 24/7 fitness expert to answer your health and training questions.
- **Premium Design**: A stunning dark-mode interface with glassmorphism and smooth Framer Motion animations.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (Turbopack)
- **Styling**: Tailwind CSS 4
- **Database**: Prisma 6 with SQLite (Local) & Turso/LibSQL (Cloud)
- **AI Architecture**: Groq SDK (LLaMA 3.3 70B Versatile)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🚀 Setup & Installation

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd fitcoach
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root:
```env
# Database
TURSO_DATABASE_URL="your-turso-url"
TURSO_AUTH_TOKEN="your-turso-token"

# AI
GROQ_API_KEY="your-groq-key"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Sync Database
If using Turso, run:
```bash
node scripts/sync-turso.mjs
```

### 5. Start Development
```bash
npx prisma generate
npm run dev
```

## 🧠 Design Decisions & Tradeoffs

- **Turso (LibSQL)**: We chose Turso to maintain the simplicity of SQLite while solving the "ephemeral filesystem" problem on serverless hosts like Vercel. This provides free, persistent storage with zero cold starts.
- **Groq for AI**: We prioritized speed. Groq's LPU performance allows the "AI Nudge" and "Coach AI" to feel instantaneous, making the app feel alive rather than waiting for slow LLM tokens.
- **Manual Sync Script**: Since Prisma's CLI doesn't natively support Turso's HTTPS protocol for SQLite, we implemented a custom sync script to ensure a smooth developer experience.
- **Glassmorphism**: The UI uses high-transparency backdrop blurs and subtle radial gradients to create a "premium SaaS" feel that differentiates it from standard trackers.

## 📄 License
MIT
