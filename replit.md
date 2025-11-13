# Tinkery Check-In Board

## Overview
A full-stack web application for tracking AI-related learning and teaching activities. Built with Express, React, Vite, and PostgreSQL. The app allows users to select different AI-focused activities and track their engagement.

## Project Architecture

### Tech Stack
- **Frontend**: React 18 with TypeScript, Vite, TailwindCSS, Radix UI components
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Build Tool**: Vite (frontend), esbuild (backend)
- **Runtime**: Node.js with tsx for development

### Project Structure
```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── pages/       # Page components (activity, home, learning tools)
│   │   ├── hooks/       # React hooks
│   │   └── lib/         # Utilities
│   └── index.html
├── server/          # Express backend
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API routes
│   ├── storage.ts   # Database storage interface
│   └── vite.ts      # Vite middleware setup
├── shared/          # Shared types and schemas
│   └── schema.ts    # Drizzle database schemas
└── attached_assets/ # Static assets
```

## Development Setup

### Running the Application
The application runs on a single server that handles both the API and frontend:

```bash
npm run dev
```

This starts the Express server on port 5000 with Vite middleware for HMR (Hot Module Replacement).

### Database Management
The project uses PostgreSQL with Drizzle ORM. The database schema is defined in `shared/schema.ts`.

To push schema changes to the database:
```bash
npm run db:push
```

If you encounter data-loss warnings:
```bash
npm run db:push --force
```

### Available Scripts
- `npm run dev` - Start development server (Express + Vite)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - TypeScript type checking
- `npm run db:push` - Push database schema changes

## Database Schema

Currently includes:
- `users` table with id, username, and password fields

## Configuration

### Vite Configuration
- Frontend served from `client/` directory
- Build output to `dist/public/`
- Aliases configured: `@/` → client/src, `@shared/` → shared
- **Host verification bypass enabled** for Replit proxy (allowedHosts: true)

### Server Configuration
- Port: 5000 (configurable via PORT environment variable)
- Host: 0.0.0.0 (allows external access)
- Development: Uses Vite middleware for HMR
- Production: Serves static files from dist/public

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (auto-configured by Replit)
- `PORT` - Server port (defaults to 5000)
- `NODE_ENV` - Environment mode (development/production)

## Recent Changes

### November 11, 2025
- Implemented "Teach about AI" activity page with:
  - General idea section explaining the importance of teaching students about AI
  - Random resource generator featuring 7 curated educational resources:
    - CRAFT by Stanford
    - Common Sense Education – AI Literacy Lessons
    - Experience AI (Raspberry Pi Foundation & DeepMind)
    - Stanford AIMES
    - Anthropic AI Fluency for Educators
    - ChatGPT Foundations for K-12 Educators
    - AI Pedagogy Initiative
  - Interactive button to display random resources with descriptions and links

- Implemented "Learn about AI" activity page with:
  - General idea section explaining AI literacy and responsible engagement
  - Random resource generator featuring 4 curated educational resources:
    - The Guardian – How AI Chatbots Work (visual explainer)
    - Anthropic AI Fluency Framework Foundations course
    - OpenAI Academy
    - DeepLearning.AI courses
  - Interactive button to display random resources with descriptions and links

- Implemented "Critique AI" activity page with:
  - General idea section explaining AI ethics literacy and critical evaluation
  - Two interactive buttons for different paths:
    - **Activity Button**: Randomly displays one of 2 interactive activities with description and link
      - AI Impacts and Risks Evaluation (vignettes activity)
      - Responsible AI Use Spectrum (ethical reasoning activity)
    - **Resource Button**: Randomly displays one of 4 educational resources with description and link
      - Guide to AI Ethics Literacy (Santa Clara University)
      - Enabled Emissions Campaign (environmental impact)
      - Glaze Project (protecting artists from AI)
      - Cara platform (artist-focused social media)
  - Each button click shows the selected item's full description before the user visits the link

- Implemented "Create with AI" activity page with:
  - General idea section explaining AI-assisted coding and creative project building
  - Description of the activity: turn ideas into working digital creations using AI (Replit) to design, prototype, and refine projects
  - Interactive button to access the Google Slides activity guide
  - Focus on experimentation, iteration, debugging, and discovering creative possibilities with AI-assisted coding

- Implemented "Shape AI" activity page with:
  - General idea section explaining AI-assisted coding and creative project building
  - Description of the activity: turn ideas into working digital creations using AI (Replit) to design, prototype, and refine projects
  - Interactive button to access the Google Slides activity guide
  - Focus on experimentation, iteration, debugging, and shaping projects with AI-assisted coding

### October 28, 2025
- Imported GitHub repository to Replit
- Created PostgreSQL database and pushed schema
- Configured workflow to run development server
- Added .gitignore for Node.js projects
- Verified frontend and backend integration
- All systems operational and ready for development
