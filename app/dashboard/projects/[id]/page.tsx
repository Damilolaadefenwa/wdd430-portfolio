import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/projects-db';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const numericId = Number(id);

  if (Number.isNaN(numericId)) {
    return {
      title: 'Project Not Found',
      description: 'The requested portfolio project could not be found.',
    };
  }

  const project = await getProjectById(numericId);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested portfolio project could not be found.',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Damilola Adefenwa`,
      description: project.description,
    },
  };
}

async function ProjectDetailContent({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);

  if (Number.isNaN(numericId)) {
    notFound();
  }

  const project = await getProjectById(numericId);

  if (!project) {
    notFound();
  }

  return (
    <article className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="rounded-full bg-blue-100 dark:bg-blue-900 px-3 py-1 text-xs font-semibold uppercase text-blue-800 dark:text-blue-200">
          {project.type}
        </span>
        {project.year_completed && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Completed {project.year_completed}
          </span>
        )}
      </div>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        {project.title}
      </h1>

      <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        {project.description}
      </p>

      {project.technologies && project.technologies.length > 0 && (
        <div className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-gray-100 dark:bg-gray-700 px-2.5 py-1 text-xs font-medium text-gray-800 dark:text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center gap-4 border-t border-gray-200 dark:border-gray-700 pt-4">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            View Live / Repository
          </a>
        )}
        <Link
          href="/projects"
          className="rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          Back to Projects
        </Link>
      </div>
    </article>
  );
}

export default function ProjectDetailPage(props: Props) {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <Suspense
        fallback={
          <div className="h-56 w-full rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
        }
      >
        <ProjectDetailContent params={props.params} />
      </Suspense>
    </main>
  );
}