import { ArrowLeft, MapPin, Briefcase, TrendingUp, Bookmark, ExternalLink } from 'lucide-react';
import type { Job } from '../App';

interface JobDetailsProps {
  job: Job;
  onBack: () => void;
}

export function JobDetails({ job, onBack }: JobDetailsProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 font-medium transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Jobs
      </button>

      {/* Job Header */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row gap-6 mb-6">
          {/* Company Logo */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-md">
              {job.logo}
            </div>
          </div>

          {/* Job Title and Company */}
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              {job.title}
            </h1>
            <p className="text-xl text-gray-600 font-medium mb-4">{job.company}</p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium">
                <MapPin className="w-4 h-4" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium">
                <Briefcase className="w-4 h-4" />
                {job.type}
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-50 text-green-700 rounded-lg font-medium">
                <TrendingUp className="w-4 h-4" />
                {job.level}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex-1 sm:flex-initial px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center justify-center gap-2">
            <ExternalLink className="w-5 h-5" />
            Apply Now
          </button>
          <button className="flex-1 sm:flex-initial px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2">
            <Bookmark className="w-5 h-5" />
            Save Job
          </button>
        </div>
      </div>

      {/* Job Description */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Role</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          {job.fullDescription}
        </p>
        <p className="text-gray-700 leading-relaxed">
          This is an exciting opportunity to work with cutting-edge technologies and contribute to projects that make a real impact. We value innovation, collaboration, and continuous learning.
        </p>
      </div>

      {/* Requirements */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
        <ul className="space-y-3">
          {job.requirements.map((requirement, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700 leading-relaxed">{requirement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Additional Info */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 sm:p-8 mt-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Offer</h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <span className="text-gray-700 leading-relaxed">Competitive salary and equity packages</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <span className="text-gray-700 leading-relaxed">Comprehensive health, dental, and vision insurance</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <span className="text-gray-700 leading-relaxed">Flexible working hours and remote work options</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <span className="text-gray-700 leading-relaxed">Professional development and learning opportunities</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <span className="text-gray-700 leading-relaxed">Collaborative and inclusive team culture</span>
          </li>
        </ul>
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 sticky bottom-0 bg-white py-4 border-t border-gray-200 sm:static sm:border-0 sm:bg-transparent sm:py-0">
        <button className="flex-1 sm:flex-initial px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center justify-center gap-2">
          <ExternalLink className="w-5 h-5" />
          Apply Now
        </button>
        <button className="flex-1 sm:flex-initial px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2">
          <Bookmark className="w-5 h-5" />
          Save Job
        </button>
      </div>
    </div>
  );
}
