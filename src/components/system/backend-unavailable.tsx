"use client";

export function DefaultBackendError() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-semibold">
          We&apos;re having trouble connecting
        </h1>
        <p className="text-sm opacity-80">
          Our servers seem unreachable right now. Please try again shortly.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            className="px-4 py-2 rounded-lg border"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
          <a className="px-4 py-2 rounded-lg border" href="/status">
            Status
          </a>
        </div>
      </div>
    </div>
  );
}
