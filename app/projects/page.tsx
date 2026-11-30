// import { Project } from '@/lib/projects-db';
import Link from 'next/link';
import { Suspense } from 'react';
import { fetchFilteredProjects, fetchProjectsPages } from '@/lib/projects-db';
// import { deleteProject } from '@/lib/actions';
import { ProjectSearch } from '@/components/ProjectSearch';
import { Pagination } from '@/components/Pagination';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Browse all school and open-source software development projects.',
};

async function FilteredProjectsContent({
  searchParams,
}: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  // 1. Trim extra spaces and limit search length to 100 characters
  const query = (resolvedParams?.query ?? '').trim().slice(0, 100);
  // 2. Ensure page is always a whole number of 1 or higher
  const parsedPage = Number(resolvedParams?.page);
  const currentPage = Number.isFinite(parsedPage) && parsedPage >= 1 ? Math.floor(parsedPage) : 1;
 
  const [projects, totalPages] = await Promise.all([
    fetchFilteredProjects(query, currentPage),
    fetchProjectsPages(query),
  ]);

  return (
    <>
      {projects.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">
          No projects found matching &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <ul className="space-y-4">
          {projects.map((project) => {
            // const deleteProjectWithId = deleteProject.bind(null, project.id);

            return (
              <li
                key={project.id}
                className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-lg dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-200 mt-1">
                    {project.description}
                  </p>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-blue-100 dark:bg-blue-900 px-2 py-0.5 text-xs font-medium text-blue-800 dark:text-blue-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Edit & Delete Controls */}
                {/* <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/projects/${project.id}/edit`}
                    className="rounded-md bg-gray-200 dark:bg-gray-600 px-3 py-1.5 text-sm font-medium text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500"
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
                </div> */}
              </li>
            );
          })}
        </ul>
      )}

      <Pagination totalPages={totalPages} />
    </>
  );
}

export default function ProjectsOverview({
  searchParams,
}: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        All Projects
      </h2>

      <Link
          href="/dashboard/projects"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Manage Projects
        </Link>

      {/* Suspense is required in Next.js 16 for Client Components using useSearchParams */}
      <Suspense
        fallback={
          <div className="h-10 w-full rounded-lg bg-gray-200 dark:bg-gray-700 mb-6 animate-pulse" />
        }
      >
        <ProjectSearch />
      </Suspense>

      <Suspense
        fallback={
          <p className="text-gray-500 animate-pulse">Loading projects...</p>
        }
      >
        <FilteredProjectsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}


//Previous before adding Delete and Edit button.
/* 
 return (
    <>
      {projects.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">
          No projects found matching &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <ul className="space-y-4">
          {projects.map((project) => (
            <li
              key={project.id}
              className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <h3 className="font-bold text-lg dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-200 mt-1">
                {project.description}
              </p>
              {project.technologies && project.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-blue-100 dark:bg-blue-900 px-2 py-0.5 text-xs font-medium text-blue-800 dark:text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <Pagination totalPages={totalPages} />
    </>
  );
*/