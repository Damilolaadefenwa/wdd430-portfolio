import { Suspense } from 'react';
import CreateProjectForm from './create-project-form';

export default function CreateProjectPage() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Add New Project
      </h1>
      <Suspense
        fallback={
          <div className="h-10 w-full rounded-lg bg-gray-200 dark:bg-gray-700 mb-6 animate-pulse" />
        }
      >
        <CreateProjectForm />
      </Suspense>
    </main>
  );
}