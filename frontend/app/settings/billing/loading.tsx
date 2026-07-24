export default function Loading() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-4xl font-bold">
          Billing Dashboard
        </h1>

        <div className="rounded-xl bg-white p-8 shadow">
          <p className="text-lg text-gray-500">
            Loading billing information...
          </p>
        </div>

      </div>
    </main>
  );
}