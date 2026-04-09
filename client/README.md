# Shortify — URL Shortener with Real-Time Analytics

A full-stack URL shortener with a real-time analytics dashboard built with Node.js, Express, MongoDB, and React.

## Features

- Shorten any URL with optional custom alias
- Real-time click analytics dashboard
- Geographic distribution of clicks
- Device and browser breakdown charts
- Supabase authentication — email, Google and GitHub OAuth
- Per-user link ownership — each user sees only their links
- Privacy-safe IP hashing with SHA-256

## Tech Stack

**Frontend:** React 19, Vite, Chart.js, SWR, React Router, Supabase JS

**Backend:** Node.js, Express, MongoDB, Mongoose, Zod, nanoid

**Auth:** Supabase (email/password, Google OAuth, GitHub OAuth)

**Analytics:** ip-api geolocation, useragent parsing

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally
- Supabase project

### Installation

1. Clone the repository
```bash
   git clone https://github.com/YOUR_USERNAME/shortify.git
   cd shortify
```

2. Install dependencies
```bash
   npm run install:all
```

3. Set up environment variables

   Create `server/.env`: