export function JobCardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 animate-pulse">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Logo Skeleton */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
        </div>

        {/* Content Skeleton */}
        <div className="flex-1">
          {/* Title and Company */}
          <div className="space-y-2 mb-3">
            <div className="h-6 bg-gray-200 rounded w-2/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          </div>

          {/* Badges */}
          <div className="flex gap-2 mb-3">
            <div className="h-7 bg-gray-200 rounded-lg w-24"></div>
            <div className="h-7 bg-gray-200 rounded-lg w-24"></div>
            <div className="h-7 bg-gray-200 rounded-lg w-20"></div>
          </div>

          {/* Description */}
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>

          {/* Button */}
          <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
        </div>
      </div>
    </div>
  );
}
