"use client";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ reset }: ErrorBoundaryProps) {
  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="flex flex-col items-center gap-4 max-w-md">
        <p className="arp-eyebrow">Error</p>
        <h1 className="text-3xl sm:text-4xl">Something went wrong</h1>
        <p className="arp-type-ui text-muted">
          An unexpected error occurred while loading this page.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-2 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-control bg-primary px-6 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-primary-hover active:bg-primary-active"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
