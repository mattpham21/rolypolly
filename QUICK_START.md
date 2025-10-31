# 🚀 Quick Start Guide

Get RolyPolly running in 5 minutes!

## Step 1: Set up your database

### Option A: Use Supabase (Easiest - Free tier)
```bash
1. Go to https://supabase.com and sign up
2. Create a new project
3. Go to Settings → Database
4. Copy the "Connection string" (URI format)
```

### Option B: Use Neon (Serverless Postgres - Free tier)
```bash
1. Go to https://neon.tech and sign up
2. Create a new project
3. Copy the connection string
```

### Option C: Local PostgreSQL
```bash
# If you have PostgreSQL installed:
createdb rolypolly
```

## Step 2: Create .env file

Create a file called `.env` in the root folder with:

```env
# Replace with your actual database URL
DATABASE_URL="postgresql://user:password@host:5432/database"

# Generate this by running: openssl rand -base64 32
NEXTAUTH_SECRET="your-random-secret-here"

# For local development
NEXTAUTH_URL="http://localhost:3000"
```

**Quick way to generate secret:**
```bash
# On Mac/Linux/WSL:
openssl rand -base64 32

# Or use Node.js:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Step 3: Set up the database

```bash
# Run database migrations (creates all tables)
npx prisma migrate dev --name init

# Optional: Open Prisma Studio to see your database
npx prisma studio
```

## Step 4: Start the app!

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

## First Steps in the App

1. **Sign Up**: Go to http://localhost:3000/auth/signup
   - Create your first user account

2. **Explore the Feed**: Check out the Rollydex (home page)
   - You'll see demo question and conclusion cards

3. **Create a Question**: Click "Create" in navigation
   - Try making a Rating question (e.g., "Rate the iPhone 15")
   - Or a Ranking question (e.g., "Top 10 movies")

4. **Respond**: Click on a question card
   - Submit your rating or ranking
   - See the Discussion and Data tabs

## Troubleshooting

### "Cannot connect to database"
- Check your DATABASE_URL in .env
- For cloud databases, ensure your IP is whitelisted

### "Prisma Client not found"
```bash
npx prisma generate
```

### "Port 3000 already in use"
```bash
# Kill the process using port 3000
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -ti:3000 | xargs kill -9
```

### "Authentication not working"
- Make sure NEXTAUTH_SECRET is set in .env
- Try clearing browser cookies

## What's Working Now?

✅ User authentication (sign up/sign in)
✅ Create questions (Rating & Ranking types)
✅ Respond to questions
✅ View responses in charts
✅ Comment on questions
✅ Navigation & feed
✅ User profiles
✅ Mobile responsive design

## Need More Help?

- **Full Setup Guide**: See SETUP.md
- **Deployment**: See DEPLOYMENT.md
- **Project Overview**: See README.md
- **Complete Summary**: See PROJECT_SUMMARY.md

## Next: Deploy to Production

When you're ready to deploy to rolypolly.com:

1. Push your code to GitHub
2. Connect to Vercel
3. Set up your production database
4. Configure environment variables
5. Point rolypolly.com to Vercel

See **DEPLOYMENT.md** for detailed instructions!

---

**You're all set! Happy building! 🎲**

