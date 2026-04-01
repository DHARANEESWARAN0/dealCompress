'use client';

import Link from 'next/link';
import { SignUpForm } from '@/components/auth/signup-form';
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function SignUpPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <CardHeader className="p-0 text-center mb-8">
        <CardTitle className="text-3xl font-black tracking-tight uppercase">
          Start Your <span className="text-accent italic">Journey</span>
        </CardTitle>
        <CardDescription className="text-sm font-medium mt-2">
          Join thousands of users finding the best deals across Bharat.
        </CardDescription>
      </CardHeader>

      <SignUpForm />

      <p className="mt-10 text-center text-xs font-bold text-muted-foreground uppercase tracking-wider">
        {'Already a member? '}
        <Link href="/login" className="text-primary hover:underline transition-all">
          Log In
        </Link>
      </p>
    </motion.div>
  );
}
