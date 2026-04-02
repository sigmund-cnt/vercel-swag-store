export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 animate-pulse">
      <div className="mb-8 h-9 w-32 rounded bg-gray-200 dark:bg-gray-800" />
      <div className="flex gap-3">
        <div className="h-10 w-80 rounded-lg bg-gray-200 dark:bg-gray-800" />
        <div className="h-10 w-32 rounded-lg bg-gray-200 dark:bg-gray-800" />
        <div className="h-10 w-40 rounded-lg bg-gray-200 dark:bg-gray-800" />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="aspect-square rounded-lg bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-800" />
          </div>
        ))}
      </div>
    </div>
  );
}
