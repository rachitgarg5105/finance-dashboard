import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center dark:bg-slate-950">
      <p className="text-sm font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
        404
      </p>
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p className="max-w-sm text-sm text-slate-600 dark:text-slate-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-emerald-500"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
