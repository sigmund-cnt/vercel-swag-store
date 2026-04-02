export default function Loading() {
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-2 animate-pulse">
      <div className="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800" />
      <div className="flex flex-col gap-4">
        <div className="h-7 w-2/3 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-6 w-1/4 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-12 w-full max-w-xs rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="space-y-2">
          <div className="h-4 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-4 w-4/6 rounded bg-gray-200 dark:bg-gray-800" />
        </div>
      </div>
    </div>
  );
}
