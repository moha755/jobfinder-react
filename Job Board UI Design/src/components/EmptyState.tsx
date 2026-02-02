import { Search, RefreshCw } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
        <Search className="w-12 h-12 text-gray-400" />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-2">No jobs found</h3>
      
      <p className="text-gray-600 text-center max-w-md mb-6">
        We couldn't find any jobs matching your search criteria. Try adjusting your filters or search terms.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          Clear All Filters
        </button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500 mb-2">Popular searches:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm cursor-pointer hover:bg-gray-200 transition-colors">
            React Developer
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm cursor-pointer hover:bg-gray-200 transition-colors">
            Remote Jobs
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm cursor-pointer hover:bg-gray-200 transition-colors">
            Senior Positions
          </span>
        </div>
      </div>
    </div>
  );
}
