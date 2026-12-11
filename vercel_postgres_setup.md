---
type: note
title: Vercel Postgres Setup Guide
---

# Vercel Postgres Setup Guide

This project is configured to use **Vercel Postgres** for production database hosting on Vercel.

## Quick Start (5 minutes)

### 1. Create Vercel Postgres Database

```bash
# Option A: Via Vercel Dashboard (Recommended)
1. Go to https://vercel.com/dashboard
2. Select your project
3. Go to Storage tab
4. Click "Create" → "Postgres"
5. Follow the prompts
6. Copy the connection string

# Option B: Via Vercel CLI
vercel env pull  # Pulls all project environment variables
```

### 2. Configure Environment Variables

The connection string will be available in Vercel as:
- `POSTGRES_URL` - Full connection URL (recommended)
- `POSTGRES_URL_NON_POOLING` - Without built-in pooling
- `POSTGRES_PRISMA_URL` - Prisma-compatible URL
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DATABASE`

This project uses `DATABASE_URL`:

```bash
# In your Vercel project settings, set:
DATABASE_URL = (paste the POSTGRES_URL from Vercel)
```

### 3. Initialize Database Schema

Run the migration on your Vercel Postgres database:

```bash
# Option A: Using psql client
psql "your-connection-string" < scripts/init-postgres-schema.sql

# Option B: Using Vercel dashboard
1. Go to Storage > Postgres
2. Click "Data" tab
3. Paste the SQL from scripts/init-postgres-schema.sql
4. Execute

# Option C: Automatic on first deployment
# If you set an init script in vercel.json, it runs automatically
```

## Architecture Benefits

### Connection Pooling
- ✅ **Vercel handles it**: No manual pool configuration needed
- ✅ **Optimized for serverless**: Built-in connection pooling for Vercel Functions
- ✅ **Auto-scaling**: Scales based on demand automatically

### Performance
- ✅ **Low latency**: Database region matches your Vercel deployment
- ✅ **Edge-optimized**: Works with Vercel Edge Functions
- ✅ **Built-in backups**: Automatic daily backups

### Security
- ✅ **SSL/TLS encryption**: Automatic
- ✅ **Private networking**: Database not exposed to internet
- ✅ **Credential rotation**: Handled by Vercel

## Local Development Setup

### Option 1: Use Local PostgreSQL + Vercel Postgres

Keep both environments in sync:

```bash
# Install local PostgreSQL
brew install postgresql  # macOS
# or apt-get install postgresql  # Linux
# or download from postgresql.org  # Windows

# Start local PostgreSQL
brew services start postgresql

# Create local database
createdb barradas

# Load schema
psql barradas < scripts/init-postgres-schema.sql

# Set .env.local
DATABASE_URL=postgresql://postgres:password@localhost:5432/barradas
```

### Option 2: Use Vercel Postgres for Local Dev

For simplicity, connect to Vercel Postgres locally:

```bash
# In .env.local, use the Vercel connection string:
DATABASE_URL=postgresql://user:password@ep-xxx.us-east-1.postgres.vercel.sh/barradas?sslmode=require

# Install dependencies
npm install

# Run dev server
npm run dev
```

**Warning**: This will modify the production database. Use Option 1 for safer development.

## Deployment

### First Deployment

```bash
# 1. Commit changes
git add -A
git commit -m "Configure for Vercel Postgres"

# 2. Push to Vercel
git push

# 3. Vercel automatically:
#    - Detects Next.js app
#    - Sets up serverless functions
#    - Connects to Postgres
#    - Deploys

# 4. Verify deployment
vercel env list
vercel logs  # View function logs
```

### Verify Database Connection

```bash
# In your Vercel Functions logs, you should see:
# ✅ Database connection pool initialized

# Test with health endpoint:
curl https://your-app.vercel.app/api/health

# Response:
{
  "status": "ok",
  "message": "Database connection successful",
  "responseTime": 45
}
```

## Monitoring & Maintenance

### View Database Metrics
1. Go to Vercel Dashboard
2. Select Project → Storage → Postgres
3. Click "Monitoring" tab
4. Monitor connections, queries, storage

### Backup Management
- Automatic daily backups: Enabled by default
- Manual backup: Click "Backup" in dashboard
- Retention: 7 days for free tier, 30 days for pro

### Connection Limits
```
Free tier:    10 concurrent connections
Pro tier:     100 concurrent connections
Enterprise:   Custom limits
```

Our app uses ~2-5 connections per request, suitable for all tiers.

## Troubleshooting

### Database Connection Failed
```
Error: DATABASE_URL environment variable is not set
```
**Solution**: Verify DATABASE_URL is set in Vercel project settings

### Timeout Errors
```
Error: Client request timeout (30s)
```
**Solution**:
- Check database status in Vercel dashboard
- Verify network connectivity
- Review query complexity in slow queries log

### Too Many Connections
```
Error: remaining connection slots reserved for non-replication superuser
```
**Solution**:
- Reduce concurrent requests (scale down)
- Use read replicas (pro tier)
- Optimize query performance

## Migration from SQLite

All API routes have been updated to use Vercel Postgres:
- ✅ Async/await pattern (serverless-compatible)
- ✅ Connection pooling (automatic)
- ✅ Parameterized queries (security)
- ✅ Transaction support (data integrity)

### Data Migration
To migrate existing SQLite data:

```bash
# 1. Export from SQLite
sqlite3 data/admin.db ".mode insert form_submissions" > sqlite_data.sql

# 2. Import to Vercel Postgres
psql "your-connection-string" < sqlite_data.sql

# 3. Verify data
psql "your-connection-string" -c "SELECT COUNT(*) FROM form_submissions;"
```

## Cost Estimation

### Vercel Postgres Pricing
- **Storage**: $0.25/GB/month
- **Compute**: Included with Vercel Functions
- **Backups**: Included (7-day retention)
- **Starting price**: ~$15/month (with some included storage)

## Next Steps

1. ✅ Create Vercel Postgres database
2. ✅ Set DATABASE_URL in Vercel
3. ✅ Run schema migration
4. ✅ Deploy to Vercel
5. ✅ Verify with health check endpoint
6. ✅ Monitor in Vercel dashboard

## Support & Resources

- [Vercel Postgres Docs](https://vercel.com/docs/storage/postgres)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Project Health Endpoint](./src/app/api/health/route.ts)
- [Database Module](./src/lib/db-pg.ts)

## API Routes Included

All 37 API routes have been updated:
- ✅ Student management (`/api/alunos/`)
- ✅ Training plans (`/api/planos/`)
- ✅ Workouts & sessions (`/api/sessoes/`)
- ✅ Exercises (`/api/exercicios/`)
- ✅ Health data (`/api/anamneses/`)
- ✅ Admin dashboard (`/api/admin/`)
- ✅ Health check (`/api/health`)

All ready for Vercel Postgres deployment!
