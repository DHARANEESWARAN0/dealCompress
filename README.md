# DealCompress - AI Advisor App 🚀

A modern, full-stack web application built with **Next.js 14** and **AI-powered features** to help users discover rides and compare deals intelligently.

**Status:** 🚧 In Development

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Features](#features)
- [Known Issues](#known-issues)
- [Development Guidelines](#development-guidelines)
- [Contributing](#contributing)
- [License](#license)

---

## 📖 Project Overview

**DealCompress** is an AI-powered advisor application designed to:
- 🗺️ Display and manage ride locations on interactive maps
- 💰 Compare deals and provide intelligent recommendations
- 🤖 Leverage Google Genkit AI for smart insights
- 📊 Visualize data with responsive charts and analytics
- 🎨 Deliver a seamless, modern user experience with dark mode support

### Use Cases
- Ride-sharing platform with map integration
- Deal comparison and recommendation engine
- AI-assisted decision making for users

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14.2.14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality, accessible components
- **Framer Motion** - Smooth animations

### Backend & Services
- **Firebase** - Authentication, Realtime Database, Hosting
- **Google Genkit** - AI/ML capabilities
- **Google Maps API** - Location-based services

### UI & Data Visualization
- **Recharts** - Data visualization library
- **Lucide React** - Icon library
- **Radix UI** - Headless component library
- **Embla Carousel** - Carousel functionality

### Form & Validation
- **React Hook Form** - Efficient form handling
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Form validation resolvers

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

---

## 📦 Prerequisites

Before you begin, ensure you have:
- **Node.js** (v18.17 or later) [Download](https://nodejs.org)
- **npm** (v9 or later) or **yarn**
- **Git** for version control
- **Firebase Account** [Sign up](https://firebase.google.com)
- **Google Cloud Account** for Genkit and Maps API

---

## 🚀 Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/dealcompress.git
cd dealcompress
```

### Step 2: Install Dependencies
```bash
npm install
```

Or with yarn:
```bash
yarn install
```

### Step 3: Verify Installed Packages
```bash
npm list
```

---

## 🔐 Environment Setup

### Create `.env.local` File
Create a `.env.local` file in the **project root** with the following variables:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_api_key_here

# Genkit AI Configuration
NEXT_PUBLIC_GENKIT_API_KEY=your_genkit_key_here
GENKIT_API_KEY=your_genkit_key_here
```

### Getting Your Credentials

**Firebase:**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Go to Project Settings → Service Accounts
4. Copy the credentials into your `.env.local`

**Google Maps API:**
1. Enable Maps JavaScript API in [Google Cloud Console](https://console.cloud.google.com)
2. Create an API key with Maps restrictions
3. Add to `.env.local`

**Genkit:**
1. Set up Google Genkit in your Google Cloud project
2. Configure API keys
3. Add to `.env.local`

---

## 🎯 Running the Project

### Development Mode
```bash
npm run dev
```
Your app will be available at **http://localhost:3000**

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

---

## 📁 Project Structure

```
dealcompress/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── chart.tsx       # Chart component
│   │   │   ├── calendar.tsx    # Calendar component
│   │   │   └── ...
│   │   ├── rides/
│   │   │   └── ride-map.tsx    # Map component for rides
│   │   └── ...
│   ├── lib/
│   │   ├── utils.ts            # Utility functions
│   │   │   └── firebase.ts         # Firebase config
│   │   ├── ai/
│   │   │   └── dev.ts              # Genkit AI setup
│   └── hooks/                  # Custom React hooks
├── public/                     # Static assets
├── .env.local                  # Environment variables (create this!)
├── next.config.mjs             # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
└── README.md                   # This file
```

---

## ✨ Features

### ✅ Implemented
- Next.js 14 App Router setup
- Tailwind CSS + shadcn/ui components
- Firebase integration (ready for auth)
- Google Maps integration
- Recharts for data visualization
- Dark mode support with next-themes
- Form validation with React Hook Form + Zod
- TypeScript strict mode

### 🚧 In Development
- Google Genkit AI integration
- Ride filtering and sorting
- Deal comparison logic
- User authentication
- Real-time data updates

### 📝 Planned
- User profiles and preferences
- Advanced search filters
- Notifications system
- Mobile app version

---

## ⚠️ Known Issues

### TypeScript Errors
The project has **9 TypeScript errors** that need fixing:

#### 1. **Missing Module Declarations**
```
src/components/ui/chart.tsx - recharts types
src/components/ui/carousel.tsx - embla-carousel-react types
```
**Fix:** Install type definitions
```bash
npm install --save-dev @types/recharts
```

#### 2. **Google Maps Type Issues**
```
src/components/rides/ride-map.tsx(49,12): Property 'load' does not exist
```
**Fix:** Add proper Google Maps types
```typescript
import { Loader } from '@googlemaps/js-api-loader';
```

#### 3. **Implicit Any Types**
Multiple files have parameters without type annotations
**Fix:** Add explicit types:
```typescript
// Before
const handler = (e) => { }

// After
const handler = (e: React.ChangeEvent<HTMLInputElement>) => { }
```

#### 4. **Chart Component Props**
```
src/components/ui/chart.tsx - Property 'payload' does not exist
```
**Fix:** Add proper Recharts type definitions

### Suggested Actions
- [ ] Run `npm install -D @types/recharts`
- [ ] Fix implicit any types in handlers
- [ ] Add proper TypeScript types to Genkit functions
- [ ] Suppress errors in `tsconfig.json` if needed:
```json
{
  "compilerOptions": {
    "noImplicitAny": false
  }
}
```

---

## 👨‍💻 Development Guidelines

### Code Style
- Follow ESLint configuration (`eslint-config-next`)
- Use TypeScript for type safety
- Use Tailwind CSS classes for styling
- Keep components in `src/components/`

### Component Structure
```typescript
'use client';  // Client component

import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';

interface MyComponentProps {
  children: ReactNode;
  onClick?: () => void;
}

export function MyComponent({ children, onClick }: MyComponentProps) {
  return (
    <Button onClick={onClick}>
      {children}
    </Button>
  );
}
```

### Adding New Components
1. Create file in `src/components/`
2. Use shadcn/ui components where possible
3. Add TypeScript interfaces
4. Use Tailwind for styling
5. Export from component barrel file

### Form Handling

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const schema = z.object({
  email: z.string().email(),
});

export function MyForm() {
  const form = useForm({
    resolver: zodResolver(schema),
  });

  return <form>{/* form fields */}</form>;
}
```

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature`
3. **Make** your changes and commit: `git commit -m 'Add feature'`
4. **Push** to branch: `git push origin feature/your-feature`
5. **Open** a Pull Request

### Commit Convention
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Code style changes
refactor: Code refactoring
test: Add tests
chore: Update dependencies
```

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables Not Loading
- Ensure `.env.local` is in **project root** (same level as `package.json`)
- Restart dev server after adding/changing env variables
- Prefix with `NEXT_PUBLIC_` for client-side access

### TypeScript Errors
```bash
# Rebuild TypeScript
npm run build

# Check for errors
npx tsc --noEmit
```

---

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [Google Genkit](https://github.com/firebase/genkit)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 📝 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 👤 Author

**Dharaneeswaran A**
- GitHub: [@yourgithub](https://github.com)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Next.js Team](https://nextjs.org) for the amazing framework
- [shadcn](https://shadcn.com) for shadcn/ui components
- [Firebase](https://firebase.google.com) for backend services
- [Google Cloud](https://cloud.google.com) for Maps and Genkit

---

## 📞 Support

If you encounter issues:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review [Known Issues](#known-issues)
3. Open an issue on GitHub with:
   - Clear description
   - Steps to reproduce
   - Error messages/screenshots
   - Environment details (OS, Node version, npm version)

---

**Last Updated:** April 2026
**Version:** 0.1.0

Happy Coding! 🎉
