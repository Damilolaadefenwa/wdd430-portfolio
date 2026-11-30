import Link from 'next/link';
import { Suspense } from 'react';
import { getProjects } from '@/lib/projects-db';
import { deleteProject } from '@/lib/actions';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Manage Projects', robots: { index: false } };

async function DashboardProjectList() {
  const projects = await getProjects();

  if (projects.length === 0) {
    return (
      <p className="text-gray-600 dark:text-gray-300">
        No projects yet. Click &ldquo;+ Add Project&rdquo; to create your first one.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {projects.map((project) => {
        const deleteProjectWithId = deleteProject.bind(null, project.id);

        return (
          <article
            key={project.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm"
          >
            <div>
              <span className="text-xs font-semibold uppercase text-blue-600 dark:text-blue-400">
                {project.type} {project.year_completed ? `• ${project.year_completed}` : ''}
              </span>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {project.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={`/dashboard/projects/${project.id}/edit`}
                className="rounded-md bg-gray-200 dark:bg-gray-700 px-3 py-1.5 text-sm font-medium text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Edit
              </Link>
              <form action={deleteProjectWithId}>
                <button
                  type="submit"
                  className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </form>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function DashboardProjectsPage() {
  return (
    <main>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Manage Portfolio Projects
        </h1>
        <Link
          href="/dashboard/projects/create"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Add Project
        </Link>
      </div>

      <Suspense fallback={<p className="text-gray-500 animate-pulse">Loading projects...</p>}>
        <DashboardProjectList />
      </Suspense>
    </main>
  );
}