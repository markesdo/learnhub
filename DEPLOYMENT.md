# LearnHub Deployment Guide

## Pre-Deployment Security Checklist ✅

All critical security issues have been fixed:

- ✅ **Open Redirect**: Fixed login redirect validation
- ✅ **Search Path Functions**: Database functions now have explicit search_path
- ✅ **RLS Performance**: Optimized with (SELECT auth.*()) patterns
- ✅ **Foreign Key Index**: Added index on resources.owner_id

## Environment Variables Required

Set these in your Vercel project settings (or local .env.local):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## Deployment Steps

### 1. Supabase Setup

Your database is already configured with:
- `profiles` table with RLS
- `resources` table with RLS  
- Auto-create profile trigger
- Auto-set owner trigger

### 2. Vercel Deployment

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel

# Follow prompts to:
# - Link to existing project or create new
# - Add environment variables
# - Confirm deployment
```

Or use the web interface:
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your Git repository
3. Add environment variables
4. Deploy

### 3. Post-Deployment Verification

Smoke test checklist from PRD:

#### Basic Functionality
- [ ] Landing page loads
- [ ] Resources listing works
- [ ] Search and filter work

#### Authentication
- [ ] User can sign up
- [ ] User can log in
- [ ] User can log out
- [ ] Protected routes redirect to login when not authenticated

#### Resource Management
- [ ] Authenticated user can create resource
- [ ] Resource appears on dashboard
- [ ] Resource appears on public resources page
- [ ] Owner can delete their own resource
- [ ] Owner cannot delete other's resources (RLS blocks)

#### Testing Accounts

Create a test account to verify:
```bash
# In Supabase Dashboard or via SQL:
-- User should be created via signup flow
-- Or manually:
-- 1. Go to Authentication > Users
-- 2. Click "Add user"
-- 3. Use email: test@learnhub.com
-- 4. Profile will auto-create via trigger
```

## Security Features

- **Row Level Security (RLS)**: Enforced at database level
- **Open Redirect Protection**: All redirects validated
- **Secure Session Management**: Via Supabase SSR
- **Input Validation**: Zod schemas on all forms
- **Type Safety**: TypeScript strict mode

## Performance Optimizations

- **RLS Query Optimization**: Auth calls wrapped in SELECT
- **Indexes**: Added on foreign keys and frequently queried columns
- **Cursor Pagination**: Efficient for large datasets

## Known Limitations (By Design)

- No email confirmation (instant login)
- No resource editing (MVP scope)
- Basic search (no advanced filters)
- No moderation (all content public)

## Monitoring

### Vercel
- Deployment logs: Vercel Dashboard > Deployments
- Analytics: Vercel Dashboard > Analytics

### Supabase
- Logs: Dashboard > Logs > API
- Database: Dashboard > Database > Logs
- Advisors: Dashboard > Advisors (Security & Performance)

## Optional Enhancements

### Enable Leaked Password Protection
1. Go to Supabase Dashboard > Authentication > Settings
2. Enable "Check HaveIBeenPwned" for leaked passwords

### Add Error Boundaries
Create `app/error.tsx` for better error handling:
```typescript
'use client'
export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2>Something went wrong!</h2>
        <button onClick={reset}>Try again</button>
      </div>
    </div>
  )
}
```

## Support

For issues or questions:
- Check Supabase logs for database errors
- Check Vercel logs for application errors
- Review browser console for client-side issues

## Next Steps (Post-MVP)

From PRD roadmap:
- Phase A: Edit resources, better search
- Phase B: Tags, collections
- Phase C: Moderation, roles
- Phase D: Comments, ratings
- Phase E: AI features
- Phase F: Advanced performance & monitoring

