'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { createProject, type State } from '@/lib/actions';

const initialState: State = { message: null, errors: {} };

export default function CreateProjectForm() {
  const [state, formAction, isPending] = useActionState(
    createProject,
    initialState
  );

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-4 rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm"
    >
      {/* Project Title */}
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200"
        >
          Project Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={state.values?.title ?? ''}
          placeholder="e.g., Weather Dashboard"
          className="block w-full rounded-md border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-blue-500 focus:ring-2"
          aria-describedby="title-error"
          required
        />
        <div id="title-error" aria-live="polite" aria-atomic="true">
          {state.errors?.title?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <label
          htmlFor="type"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200"
        >
          Category
        </label>
        <select
          id="type"
          name="type"
          key={state.values?.type ?? 'school'}
          defaultValue={state.values?.type ?? 'school'}
          className="block w-full rounded-md border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-blue-500 focus:ring-2"
          aria-describedby="type-error"
        >
          <option value="school">School Project</option>
          <option value="opensource">Open Source Project</option>
        </select>
        <div id="type-error" aria-live="polite" aria-atomic="true">
          {state.errors?.type?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={state.values?.description ?? 'school'}
          placeholder="Describe what this project does (at least 20 characters)..."
          className="block w-full rounded-md border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-blue-500 focus:ring-2"
          aria-describedby="description-error"
          required
        />
        <div id="description-error" aria-live="polite" aria-atomic="true">
          {state.errors?.description?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <div>
        <label
          htmlFor="technologies"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200"
        >
          Technologies (comma-separated)
        </label>
        <input
          id="technologies"
          name="technologies"
          type="text"
          defaultValue={state.values?.technologies?? 'school'}
          placeholder="Next.js, TypeScript, Tailwind CSS"
          className="block w-full rounded-md border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-blue-500 focus:ring-2"
          aria-describedby="technologies-error"
          required
        />
        <div id="technologies-error" aria-live="polite" aria-atomic="true">
          {state.errors?.technologies?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      {/* Year Completed */}
      <div>
        <label
          htmlFor="year_completed"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200"
        >
          Year Completed
        </label>
        <input
          id="year_completed"
          name="year_completed"
          type="number"
          min="2000"
          max={new Date().getFullYear()}
          defaultValue={state.values?.year_completed ?? ''}
          placeholder="2026"
          className="block w-full rounded-md border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-blue-500 focus:ring-2"
          aria-describedby="year_completed-error"
          required
        />
        <div id="year_completed-error" aria-live="polite" aria-atomic="true">
          {state.errors?.year_completed?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      {/* Optional Link */}
      <div>
        <label
          htmlFor="link"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-200"
        >
          GitHub or Live Link (optional)
        </label>
        <input
          id="link"
          name="link"
          type="url"
          defaultValue={state.values?.link ?? ''}
          placeholder="https://github.com/..."
          className="block w-full rounded-md border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-slate-900 dark:text-white outline-none ring-blue-500 focus:ring-2"
          aria-describedby="link-error"
        />
        <div id="link-error" aria-live="polite" aria-atomic="true">
          {state.errors?.link?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      {/* General Form Error Summary */}
      <div aria-live="polite" aria-atomic="true">
        {state.message ? (
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            {state.message}
          </p>
        ) : null}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? 'Saving...' : 'Save Project'}
        </button>
        <Link
          href="/dashboard/projects"
          className="rounded-md border border-slate-300 dark:border-gray-600 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-gray-200 transition hover:bg-slate-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}