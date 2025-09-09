# 🚀 Smart Subscription Tracker

A Progressive Web App (PWA) built with Next.js, TailwindCSS, and Supabase for tracking and managing your subscriptions.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-repo%2Fsmart-subscription-tracker)

## ✨ Features

- 🔑 **Authentication** - Google & Email login via Supabase Auth
- ➕ **Subscription Management** - Add, edit, delete subscriptions with:
  - Service name (Netflix, Spotify, BPJS, etc.)
  - Price in IDR
  - Billing cycle (monthly/yearly)
  - Next due date
- 📊 **Dashboard** - Overview of total expenses and upcoming payments
- 📋 **Subscription List** - Complete CRUD operations with search and filters
- ⏰ **Smart Reminders** - API for upcoming payment notifications
- 🎨 **Dark Mode** - Toggle between light and dark themes
- 📱 **PWA Support** - Works offline and can be installed on mobile devices
- 🔒 **Secure** - Row Level Security (RLS) with Supabase

## � Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Vercel account (for deployment)

### 1. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the setup script from `supabase-setup.sql`
3. Enable Google OAuth in Authentication > Settings > Auth Providers
4. Get your project URL and anon key from Settings > API

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
```

### 3. Install and Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📱 PWA Installation

The app is a Progressive Web App and can be installed on:

- **Mobile devices**: Add to Home Screen
- **Desktop**: Install via browser
- **Android APK**: Use [PWABuilder](https://www.pwabuilder.com/) to generate APK

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📂 Project Structure

```
├── app/
│   ├── api/
│   │   ├── subscriptions/      # CRUD API routes
│   │   └── notify/             # Notification API
│   ├── auth/                   # Authentication pages
│   ├── dashboard/              # Dashboard page
│   ├── subscriptions/          # Subscription management
│   │   └── add/                # Add subscription form
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── Navbar.tsx              # Navigation component
│   └── ThemeProvider.tsx       # Dark mode provider
├── lib/
│   └── supabaseClient.ts       # Supabase configuration
├── types/
│   ├── database.ts             # Database types
│   └── subscription.ts         # App types
├── public/
│   ├── manifest.json           # PWA manifest
│   └── sw.js                   # Service worker
└── supabase-setup.sql          # Database schema
```

## � Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

1. **Database Changes**: Update `supabase-setup.sql` and run in Supabase
2. **Types**: Update types in `types/` directory
3. **API Routes**: Add new routes in `app/api/`
4. **Components**: Create reusable components in `components/`

## 🔔 Notifications

The app includes an API endpoint (`/api/notify`) for sending reminders about upcoming payments. You can:

- Integrate with email services (SendGrid, Nodemailer)
- Add push notifications (Firebase FCM)
- Set up cron jobs for automated reminders

## 🎨 Customization

- **Colors**: Modify Tailwind config in `tailwind.config.js`
- **Icons**: Replace PWA icons in `public/` directory
- **Themes**: Customize dark mode in components

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the [Supabase documentation](https://supabase.com/docs)
- Check the [Next.js documentation](https://nextjs.org/docs)