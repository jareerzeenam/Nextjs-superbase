import React from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';

import client from '@/api/client';
import { toast } from 'sonner';

const Signup = () => {
  const handleSignup = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    const { data, error } = await client.auth.signUp({
      email,
      password,
    });

    console.log({ data, error });

    if (error) {
      toast.error('Signup failed');
      return;
    }

    toast.success('Signup successful, please login!');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign in to your account</CardTitle>
      </CardHeader>
      <form autoComplete="off" onSubmit={handleSignup}>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col gap-6">
            <div className="grit gap-2">
              <Label htmlFor="email" className="mb-2">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoFocus
              />
            </div>
            <div className="grit gap-2">
              <Label htmlFor="password" className="mb-2">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 mt-2">
          <Button type="submit" className="w-full">
            Sign up
          </Button>
          {/* You can add a link to signup or forgot password here */}
        </CardFooter>
      </form>
    </Card>
  );
};

export default Signup;
