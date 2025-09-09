# 🚀 Deployment Guide

## Prerequisites
- GitHub account
- Vercel account
- Supabase account

## Step 1: Setup Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (2-3 minutes)
3. Go to the SQL Editor in your Supabase dashboard
4. Copy and paste the entire content of `supabase-setup.sql` and execute it
5. Go to Authentication > Settings
6. Configure Google OAuth (optional but recommended):
   - Enable Google provider
   - Add your domain to redirect URLs
7. Note down your:
   - Project URL (found in Settings > API)
   - Anon public key (found in Settings > API)
   - Service role key (found in Settings > API) - Keep this secret!

## Step 2: Prepare for Deployment

1. Push your code to a GitHub repository
2. Make sure all your environment variables are ready:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
NEXTAUTH_URL=https://your-app.vercel.app
NEXTAUTH_SECRET=any_random_secret_string_here
```

## Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Install Command: `npm install`
5. Add Environment Variables:
   - Add all the variables from your `.env.local` file
   - Make sure `NEXTAUTH_URL` points to your Vercel domain
6. Click "Deploy"

## Step 4: Configure Supabase for Production

1. In your Supabase dashboard, go to Authentication > Settings
2. Add your Vercel domain to "Site URL" and "Redirect URLs":
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/**`

## Step 5: Test Your Deployment

1. Visit your deployed app
2. Test authentication (both email and Google if configured)
3. Test adding/editing/deleting subscriptions
4. Test PWA functionality:
   - On mobile: Try "Add to Home Screen"
   - On desktop: Look for install prompt in browser

## Step 6: Create Android APK (Optional)

1. Go to [PWABuilder.com](https://www.pwabuilder.com/)
2. Enter your deployed app URL
3. Click "Start" and wait for analysis
4. Click "Package For Stores"
5. Select "Android" and download your APK
6. You can sideload this APK or publish to Google Play Store

## Environment Variables Explained

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public key for client-side operations
- `SUPABASE_SERVICE_ROLE_KEY`: Secret key for server-side operations
- `NEXTAUTH_URL`: Your deployed app URL
- `NEXTAUTH_SECRET`: Random string for JWT encryption

## Troubleshooting

### Build Errors
- Make sure all dependencies are installed
- Check for TypeScript errors
- Verify environment variables are set

### Authentication Issues
- Verify Supabase URLs are correct
- Check that redirect URLs are properly configured
- Ensure Google OAuth is properly set up if using

### Database Issues
- Verify the SQL setup script ran successfully
- Check RLS policies are enabled
- Ensure user has proper permissions

### PWA Issues
- Verify manifest.json is accessible
- Check service worker is registered
- Ensure HTTPS is enabled (required for PWA)

## Performance Optimization

1. **Images**: Add optimized icons for all PWA sizes
2. **Caching**: Configure appropriate cache headers
3. **Bundle Size**: Use dynamic imports for large components
4. **Database**: Add indexes for frequently queried fields

## Security Checklist

- ✅ RLS policies enabled on all tables
- ✅ Environment variables secured
- ✅ Service role key kept private
- ✅ HTTPS enabled
- ✅ CORS properly configured
- ✅ Input validation on all forms

## Monitoring

Consider adding:
- Error tracking (Sentry)
- Analytics (Vercel Analytics)
- Performance monitoring (Vercel Speed Insights)
- Uptime monitoring

Your Smart Subscription Tracker is now live and ready for users! 🎉
