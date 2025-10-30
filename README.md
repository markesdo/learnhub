# LearnHub

A simple web app where students, teachers, and self-learners can share learning resources (link + short description) and browse them publicly.

## Features

- **Public Resources**: Browse all shared learning resources (videos, articles, PDFs)
- **Search & Filter**: Full-text search over titles and descriptions, filter by type
- **User Dashboard**: View your own submissions with statistics
- **Authentication**: Secure email/password sign up and login
- **Submit Resources**: Share learning materials with the community

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Backend**: Supabase (PostgreSQL + Auth)
- **Validation**: Zod
- **Deployment**: Vercel (Frontend), Supabase Cloud (Database)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account and project

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd learnhub
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these values in your Supabase project settings under API.

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

The app uses Supabase with the following tables:

- `profiles` - User profiles linked to auth.users
- `resources` - Learning resources shared by users

Row Level Security (RLS) is enabled to ensure:
- Public read access to resources
- Users can only delete their own resources
- Authenticated users can insert resources

## Deployment

### Deploy to Vercel

1. **Push your code to GitHub**

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**
   In Vercel project settings, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Deploy**
   Vercel will automatically detect Next.js and deploy your app.

### Pre-Deployment Checklist

- ✅ Environment variables configured
- ✅ Supabase RLS policies tested
- ✅ Test account created
- ✅ All features working (signup, login, submit, delete)

## Security Features

- **Open Redirect Protection**: Login redirects validated to prevent phishing
- **RLS Policies**: Database-level access control
- **Secure Authentication**: Supabase handles password hashing and session management
- **Input Validation**: Zod schema validation on all forms
- **Type Safety**: TypeScript strict mode enabled

## Project Structure

```
learnhub/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication routes (login, signup, callback)
│   ├── dashboard/         # User dashboard
│   ├── resources/         # Public resources listing
│   ├── submit/            # Resource submission form
│   └── components/        # Shared React components
├── lib/                    # Utility functions
│   ├── supabase/          # Supabase client setup
│   ├── auth/              # Auth helpers
│   ├── resources/         # Resource query helpers
│   └── validation/        # Zod schemas
├── middleware.ts          # Route protection
└── package.json
```

## Contributing

This is an MVP project. Suggestions and improvements are welcome!

## License

MIT

## Credits

Built with Next.js, Supabase, and Tailwind CSS.
