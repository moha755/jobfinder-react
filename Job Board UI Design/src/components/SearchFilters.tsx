import { Search, X } from 'lucide-react';

interface SearchFiltersProps {
  searchQuery: string;
  jobType: string;
  level: string;
  onSearchChange: (query: string) => void;
  onJobTypeChange: (type: string) => void;
  onLevelChange: (level: string) => void;
  onClearFilters: () => void;
}

export function SearchFilters({
  searchQuery,
  jobType,
  level,
  onSearchChange,
  onJobTypeChange,
  onLevelChange,
  onClearFilters
}: SearchFiltersProps) {
  const hasActiveFilters = searchQuery || jobType !== 'all' || level !== 'all';

  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              id="search"
              type="text"
              placeholder="Job title or keyword"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        {/* Job Type Filter */}
        <div className="flex-1 lg:max-w-xs">
          <label htmlFor="jobType" className="block text-sm font-medium text-gray-700 mb-2">
            Job Type
          </label>
          <select
            id="jobType"
            value={jobType}
            onChange={(e) => onJobTypeChange(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

        {/* Level Filter */}
        <div className="flex-1 lg:max-w-xs">
          <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
            Level
          </label>
          <select
            id="level"
            value={level}
            onChange={(e) => onLevelChange(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer"
          >
            <option value="all">All Levels</option>
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
          </select>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <div className="flex items-end">
            <button
              onClick={onClearFilters}
              className="px-4 py-2.5 text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2 font-medium whitespace-nowrap"
            >
              <X className="w-4 h-4" />
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
