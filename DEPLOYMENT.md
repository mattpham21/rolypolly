# RolyPolly Deployment Guide

## Deploying to Vercel with rolypolly.com

### Prerequisites
- Vercel account
- Domain rolypolly.com configured in your domain registrar
- PostgreSQL database (Supabase, Neon, or Railway recommended)

### Step 1: Database Setup

#### Option A: Supabase (Recommended)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy the connection string (Settings → Database → Connection string → URI)
4. Format: `postgresql://postgres:[password]@[host]:5432/postgres`

#### Option B: Neon
1. Go to [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string

### Step 2: Prepare Environment Variables

You'll need these environment variables:

```bash
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=<generate-a-random-secret>
NEXTAUTH_URL=https://rolypolly.com
```

Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### Step 3: Deploy to Vercel

#### Via CLI:
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Add environment variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL

# Deploy to production
vercel --prod
```

#### Via Dashboard:
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Configure environment variables in Settings → Environment Variables
4. Deploy

### Step 4: Configure Domain

1. In Vercel dashboard, go to your project
2. Settings → Domains
3. Add rolypolly.com
4. Follow DNS configuration instructions:
   - Add A record: `76.76.21.21`
   - Or add CNAME: `cname.vercel-dns.com`

### Step 5: Run Database Migrations

After first deployment:

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# (Optional) Seed database
npm run seed
```

### Step 6: Verify Deployment

1. Visit https://rolypolly.com
2. Test key functionality:
   - Feed loads correctly
   - Navigation works
   - Create page accessible
   - No console errors

### Post-Deployment Checklist

- [ ] Database connected successfully
- [ ] Domain rolypolly.com pointing to Vercel
- [ ] SSL certificate active (automatic via Vercel)
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Test user registration/login (when auth implemented)
- [ ] Check mobile responsiveness
- [ ] Monitor error logs in Vercel dashboard

### Ongoing Maintenance

**Database Backups:**
- Supabase: Automatic backups included
- Neon: Configure backup schedule
- Railway: Enable automatic backups

**Monitoring:**
- Vercel Analytics: Enable in project settings
- Error tracking: Consider Sentry integration
- Database monitoring: Use provider's dashboard

**Updates:**
```bash
# Make changes locally
git add .
git commit -m "Update features"
git push origin main

# Vercel auto-deploys on push to main
```

### Troubleshooting

**Database connection errors:**
- Verify DATABASE_URL format
- Check database is accessible (IP whitelist)
- Ensure connection pooling if needed

**Domain not connecting:**
- DNS propagation can take 24-48 hours
- Verify DNS records with `dig rolypolly.com`
- Check Vercel domain settings

**Build failures:**
- Check build logs in Vercel
- Verify all dependencies in package.json
- Test build locally: `npm run build`

### Environment-Specific URLs

- Production: https://rolypolly.com
- Preview: Automatic preview URLs for each PR
- Development: http://localhost:3000

---

Need help? Check:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Prisma Production](https://www.prisma.io/docs/guides/deployment)

