'use client';

import { useEffect } from 'react';
import useAuth from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import client from '@/api/client';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/');
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return null;
  }

  return (
    <div className="justify-center items-center flex flex-col w-full h-screen">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome to your dashboard!</p>
      <Button
        onClick={() => {
          client.auth.signOut();
        }}
        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded mt-2 cursor-pointer"
      >
        Sign out
      </Button>
    </div>
  );
};

export default Dashboard;
