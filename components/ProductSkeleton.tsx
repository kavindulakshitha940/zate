export default function ProductSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 shadow-sm animate-pulse">
      <div className="relative aspect-square w-full mb-4 rounded-xl bg-gray-200 dark:bg-gray-800" />
      <div className="h-3 w-1/4 bg-gray-200 dark:bg-gray-800 rounded-full mb-3" />
      <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-800 rounded-full mb-4" />
      <div className="mt-auto h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded-full" />
    </div>
  )
}
