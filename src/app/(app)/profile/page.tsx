'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Heart, Bell, History, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/use-auth';

function ProfileSkeleton() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-col items-center gap-6 md:flex-row">
        <Skeleton className="h-24 w-24 rounded-full" />
        <div className="space-y-2 text-center md:text-left">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-6 w-64" />
        </div>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { userProfile, loading, logout, updateUserProfile } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhotoUrl, setEditPhotoUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (!loading && !userProfile) {
      router.push('/login');
    }
    if (userProfile) {
      setEditName(userProfile.name || '');
      setEditPhotoUrl(userProfile.photoURL || '');
    }
  }, [loading, userProfile, router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleSaveProfile = async () => {
    if (!updateUserProfile) return;
    setIsSaving(true);
    try {
      await updateUserProfile(editName, editPhotoUrl);
      setIsEditModalOpen(false);
    } catch (e) {
      // API error handled by auth context toast
    } finally {
      setIsSaving(false);
    }
  };

  if (!isClient || loading || !userProfile) {
    return <ProfileSkeleton />;
  }

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const infoCards = [
    {
      title: 'Saved Deals',
      description: 'Your favorite deals, all in one place.',
      icon: Heart,
      count: 0,
    },
    {
      title: 'Price Alerts',
      description: 'Notifications for price drops on products you watch.',
      icon: Bell,
      count: 0,
    },
    {
      title: 'Search History',
      description: 'Revisit your recent searches and comparisons.',
      icon: History,
      count: 0,
    },
  ];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
          <Avatar className="h-24 w-24 border-4 border-primary/20">
            <AvatarImage src={userProfile?.photoURL ?? ''} alt={userProfile?.name ?? ''} />
            <AvatarFallback className="text-3xl">
              {getInitials(userProfile?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold">{userProfile?.name}</h1>
            <p className="text-muted-foreground">{userProfile?.email}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
              <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Settings className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you&apos;re done.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="photo" className="text-right">
                        Photo URL
                      </Label>
                      <Input
                        id="photo"
                        value={editPhotoUrl}
                        onChange={(e) => setEditPhotoUrl(e.target.value)}
                        className="col-span-3"
                        placeholder="https://example.com/photo.jpg"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleSaveProfile} disabled={isSaving}>
                      {isSaving ? 'Saving...' : 'Save changes'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button onClick={handleLogout} variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                Log Out
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {infoCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full text-center transition-shadow hover:shadow-lg bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <card.icon className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription className="mt-2">{card.description}</CardDescription>
                  <p className="mt-4 text-3xl font-bold text-primary">{card.count}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
