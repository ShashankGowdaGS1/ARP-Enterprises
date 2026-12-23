"use client";

export function OfflineReloadButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-[10px] border border-primary bg-primary px-6 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-primary-hover active:bg-primary-active"
    >
      Try again
    </button>
  );
}
