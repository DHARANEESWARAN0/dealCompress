import { AuthProvider } from '@/context/auth-provider';
import { ClientHeader } from '@/components/layout/client-header';
import { PageTransition } from '@/components/layout/page-transition';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="relative flex min-h-screen flex-col">
        <ClientHeader />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </AuthProvider>
  );
}
