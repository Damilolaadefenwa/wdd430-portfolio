import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/projects-db';
import { updateProject } from '@/lib/actions';

async function EditProjectForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);

  if (Number.isNaN(numericId)) {
    notFound();
  }

  const project = await getProjectById(numericId);

  if (!project) {
    notFound();
  }

  const updateProjectWithId = updateProject.bind(null, project.id);

  return (
    <form action={updateProjectWithId} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Project Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          minLength={2}
          defaultValue={project.title}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="type" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Category
        </label>
        <select
          id="type"
          name="type"
          defaultValue={project.type}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 dark:text-white"
        >
          <option value="school">School Project</option>
          <option value="opensource">Open Source Project</option>
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          required
          minLength={10}
          defaultValue={project.description}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="technologies" className="block text-sm font-medium mb-1 dark:text-gray-200">
          Technologies (comma-separated)
        </label>
        <input
          id="technologies"
          name="technologies"
          type="text"
          required
          defaultValue={project.technologies?.join(', ')}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="link" className="block text-sm font-medium mb-1 dark:text-gray-200">
          GitHub or Live Link (optional)
        </label>
        <input
          id="link"
          name="link"
          type="url"
          defaultValue={project.link ?? ''}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 dark:text-white"
        />
      </div>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Update Project
        </button>
        <Link
          href="/dashboard/projects"
          className="rounded-lg bg-gray-200 dark:bg-gray-700 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-300"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

export default function EditProjectPage(props: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Edit Project
      </h1>
      <Suspense fallback={<p className="text-gray-500 animate-pulse">Loading project details...</p>}>
        <EditProjectForm params={props.params} />
      </Suspense>
    </main>
  );
}