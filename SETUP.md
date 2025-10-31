# RolyPolly Setup Guide

Welcome to RolyPolly! This guide will help you get the project up and running locally.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18 or higher
- **npm** or **pnpm**
- **PostgreSQL** 14 or higher (or use a cloud provider)
- **Git**

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14 with App Router
- React 18
- Prisma (ORM)
- NextAuth.js (Authentication)
- Tailwind CSS & shadcn/ui components
- Recharts (Data visualization)
- And more...

### 2. Set Up Database

#### Option A: Local PostgreSQL

If you have PostgreSQL installed locally:

```bash
# Create a database
createdb rolypolly

# Or using psql
psql -c "CREATE DATABASE rolypolly;"
```

#### Option B: Cloud Database (Recommended for beginners)

**Supabase (Free tier available):**
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy the connection string from Settings → Database

**Neon (Serverless Postgres):**
1. Go to [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/rolypolly?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-super-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

**Generate a secure NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

Or use Node.js:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Run Database Migrations

```bash
# Generate Prisma client
npx prisma generate

# Run migrations (creates all tables)
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view your database
npx prisma studio
```

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app!

## Project Structure

```
rolypolly/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth pages (signin, signup)
│   ├── api/                 # API routes
│   ├── card/[id]/           # Card detail pages
│   ├── create/              # Create question page
│   ├── explorer/            # Search page
│   ├── profile/             # User profile
│   └── page.tsx             # Home (Rollydex feed)
├── components/              # React components
│   ├── cards/              # Card display components
│   ├── data-explorer/      # Data visualization
│   ├── layout/             # Navigation, etc.
│   ├── response/           # Response input components
│   ├── providers/          # Context providers
│   └── ui/                 # shadcn/ui components
├── lib/                    # Utilities
│   ├── auth.ts             # NextAuth config
│   ├── db.ts               # Prisma client
│   ├── fuzzy-match.ts      # Fuzzy matching logic
│   └── utils.ts            # Helper functions
├── prisma/
│   └── schema.prisma       # Database schema
└── types/                  # TypeScript types
```

## Features Implemented

### ✅ Phase 1 (MVP)
- [x] User authentication (signup, login)
- [x] Create Question cards (Rating and Ranking)
- [x] Respond to Question cards
- [x] Basic data visualization (charts)
- [x] Discussion threads (comments)
- [x] Upvoting for cards and comments
- [x] Rollydex feed (main page)
- [x] Basic search UI
- [x] Navigation system

### 🚧 Coming Soon
- [ ] Conclusion cards implementation
- [ ] Demographic filtering
- [ ] Save and share Views
- [ ] Multiple Choice question type
- [ ] Subreddit creation and management
- [ ] Hashtag system
- [ ] Advanced search functionality
- [ ] Notifications

## Database Schema Overview

The main models in Prisma:

- **User**: User accounts with demographics
- **Card**: Questions and Conclusions (polymorphic)
- **Response**: User responses to questions
- **Comment**: Discussion comments (nested)
- **View**: Saved data visualizations
- **Subreddit**: Community organization
- **Upvote**: Voting system

## Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Database
npx prisma generate      # Generate Prisma client
npx prisma migrate dev   # Create/run migrations
npx prisma studio        # Open database GUI
npx prisma db push       # Push schema without migration
```

## Testing the Application

1. **Create an account:**
   - Go to http://localhost:3000
   - Click "Sign Up" or navigate to `/auth/signup`
   - Create a user account

2. **Explore features:**
   - **Rollydex**: View the feed of questions and conclusions
   - **Create**: Make a new question (Rating or Ranking)
   - **Explorer**: Search interface (UI only for now)
   - **Profile**: View your stats and activity

3. **Respond to questions:**
   - Click on a question card
   - Submit a rating (1-10) or ranking list
   - View the Discussion and Data tabs

## Troubleshooting

### Database connection errors

**Error:** `Can't reach database server`
- Check your DATABASE_URL is correct
- Ensure PostgreSQL is running
- For cloud databases, check IP whitelist settings

### Prisma errors

**Error:** `prisma/client not found`
```bash
npx prisma generate
```

**Error:** Migration issues
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Authentication not working

- Verify NEXTAUTH_SECRET is set in .env
- Check NEXTAUTH_URL matches your local URL
- Clear browser cookies and try again

### Port already in use

```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

## Development Tips

1. **Prisma Studio**: Use `npx prisma studio` to view and edit data directly
2. **Hot Reload**: Changes auto-refresh in development mode
3. **TypeScript**: Types are auto-generated from Prisma schema
4. **Tailwind**: Use IntelliSense for class suggestions
5. **Components**: shadcn/ui components are in `components/ui/`

## Next Steps

1. Implement Conclusion cards functionality
2. Add demographic filtering to Data Explorer
3. Create subreddit system
4. Implement fuzzy matching for ranking responses
5. Add real-time features with WebSockets
6. Build seed data system

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

## Need Help?

- Check the README.md for project overview
- See DEPLOYMENT.md for deployment instructions
- Open an issue on GitHub
- Review the API routes in `app/api/`

---

**Happy coding! Let's make curiosity crowdsourced! 🎲**

