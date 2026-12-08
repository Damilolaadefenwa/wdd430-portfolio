import { Suspense } from 'react';
import { LoginForm } from '@/components/LoginForm';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Owner Sign In', robots: { index: false } };

export function LoginPageList () {
  return (
    <main className="flex min-h-[75vh] items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Owner Sign In
        </h2>
        <LoginForm />
      </div>
    </main>
  );
}

export default async function LoginPage() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-4">
      <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white text-center">Welcome Back Admin!</h1>
      <Suspense fallback={<p className="text-gray-500 animate-pulse">Loading Login...</p>}>
        <LoginPageList />
      </Suspense>
    </div>
  );
}