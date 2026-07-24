"use client";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({
  error,
  reset,
}: ErrorPageProps) {
  return (
    <main className="min-h-screen bg-red-50 flex items-center justify-center">
      <div className="rounded-xl bg-white p-8 shadow-lg max-w-lg text-center">

        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Something went wrong
        </h1>

        <p className="mb-6 text-gray-700">
          {error.message}
        </p>

        <button
          onClick={reset}
          className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Try Again
        </button>

      </div>
    </main>
  );
}