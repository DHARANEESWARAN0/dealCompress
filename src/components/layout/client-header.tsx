'use client';

import { useEffect, useState } from 'react';
import { Header } from './header';

export function ClientHeader() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return <>{isClient && <Header />}</>;
}
