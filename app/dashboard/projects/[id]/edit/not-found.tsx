import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto mt-16 max-w-xl rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 text-center shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Project Not Found
      </h1>
      <p className="mt-3 text-slate-600 dark:text-gray-300">
        The project you are looking for does not exist.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/projects"
          className="rounded-md border border-slate-300 dark:border-gray-600 px-4 py-2 font-semibold text-slate-700 dark:text-gray-200 transition hover:bg-slate-50 dark:hover:bg-gray-700"
        >
          Back to Projects
        </Link>
      </div>
    </div>
  );
}