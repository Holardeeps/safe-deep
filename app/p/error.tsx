"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h2 className="mb-2 text-xl font-semibold text-red-700">
          Error fetching ecosystem package from server...
        </h2>

        <p className="mb-6 text-sm text-gray-600">
          An unexpected error occurred. Please try again.
        </p>

        <button
          onClick={reset}
          className="rounded-lg bg-teal-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
