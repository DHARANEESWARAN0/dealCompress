'use client';

import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function LoginPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
      className="flex flex-col items-center w-full"
    >
      <CardHeader className="p-0 text-center mb-10">
        <CardTitle className="text-4xl font-black tracking-tighter uppercase mb-2">
          Welcome <span className="text-primary italic">Back</span>
        </CardTitle>
        <CardDescription className="text-base font-medium opacity-70">
          Securely access your personalized deal dashboard.
        </CardDescription>
      </CardHeader>

      <div className="w-full max-w-sm">
        <LoginForm />
      </div>

      <p className="mt-12 text-center text-[10px] font-black text-muted-foreground uppercase tracking-widest">
        {"New to the platform? "}
        <Link href="/signup" className="text-primary hover:underline transition-all decoration-2 underline-offset-4">
          Create Account
        </Link>
      </p>
    </motion.div>
  );
}
