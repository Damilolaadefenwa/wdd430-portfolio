import { Suspense } from 'react';
import { auth } from '@/auth';
import { SignOutButton } from '@/components/SignOutButton';

async function OwnerHeader() {
  const session = await auth();
  return (
    <div className="mb-6 flex items-center justify-between rounded-lg bg-blue-50 dark:bg-gray-800 border border-blue-200 dark:border-gray-700 px-4 py-3">
      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
        Welcome, <span className="font-bold">{session?.user?.name ?? 'Owner'}</span>
      </p>
      <SignOutButton />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-4xl mx-auto p-6">
      <Suspense fallback={<div className="h-12 mb-6 rounded-lg bg-gray-100 animate-pulse" />}>
        <OwnerHeader />
      </Suspense>
      {children}
    </section>
  );
}