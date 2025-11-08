# TripAI - Smart Travel Companion

An intelligent travel planning application with Google OAuth authentication and AI-powered travel recommendations.

## Features

- 🔐 Google OAuth Authentication
- 🤖 AI-powered travel suggestions
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive design
- 🚀 Full-stack TypeScript

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Authentication**: Google OAuth 2.0
- **Database**: PostgreSQL with Drizzle ORM
- **Deployment**: Vercel

## Environment Variables

Create a `.env` file in the root directory:

```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
SESSION_SECRET=your-session-secret
VITE_GOOGLE_CLIENT_ID=your-google-client-id
DATABASE_URL=your-database-url
```

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`

3. Run the development server:
```bash
npm run dev
```

## Deployment to Vercel

### Prerequisites

1. **Google OAuth Setup**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
   - Create OAuth 2.0 Client ID
   - Add your Vercel domain to authorized origins

2. **Database Setup**:
   - Set up a PostgreSQL database (recommend Neon or Supabase)
   - Get the connection string

### Deploy Steps

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel
```

4. **Set Environment Variables**:
   - Go to your Vercel dashboard
   - Navigate to your project settings
   - Add environment variables:
     - `GOOGLE_CLIENT_ID`
     - `GOOGLE_CLIENT_SECRET`
     - `SESSION_SECRET`
     - `VITE_GOOGLE_CLIENT_ID`
     - `DATABASE_URL`

5. **Update Google OAuth**:
   - Add your Vercel domain to Google OAuth authorized origins
   - Format: `https://your-app.vercel.app`

6. **Redeploy**:
```bash
vercel --prod
```

## Build Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run vercel-build` - Build for Vercel deployment
- `npm run start` - Start production server

## Project Structure

```
├── api/                 # Vercel serverless functions
├── client/             # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── lib/
├── server/             # Express backend
├── shared/             # Shared types and utilities
└── vercel.json         # Vercel configuration
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License