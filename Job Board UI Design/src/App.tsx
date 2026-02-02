import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SearchFilters } from './components/SearchFilters';
import { JobCard } from './components/JobCard';
import { JobCardSkeleton } from './components/JobCardSkeleton';
import { EmptyState } from './components/EmptyState';
import { JobDetails } from './components/JobDetails';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Remote';
  level: 'Junior' | 'Mid' | 'Senior';
  description: string;
  fullDescription: string;
  requirements: string[];
  logo: string;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'Remote',
    type: 'Remote',
    level: 'Senior',
    description: 'Join our team to build cutting-edge web applications using React, TypeScript, and modern tooling.',
    fullDescription: 'We are looking for a talented Senior Frontend Developer to join our growing team. You will work on building scalable web applications that serve millions of users worldwide. This is a fully remote position with flexible working hours.',
    requirements: [
      '5+ years of experience with React and TypeScript',
      'Strong understanding of web performance optimization',
      'Experience with state management (Redux, Zustand, etc.)',
      'Excellent communication and collaboration skills',
      'Experience with modern build tools (Vite, Webpack, etc.)'
    ],
    logo: 'TC'
  },
  {
    id: '2',
    title: 'Frontend Engineer',
    company: 'StartupHub',
    location: 'San Francisco, CA',
    type: 'Full-time',
    level: 'Mid',
    description: 'Build beautiful and performant user interfaces for our fast-growing SaaS platform.',
    fullDescription: 'StartupHub is seeking a passionate Frontend Engineer to help us revolutionize the startup ecosystem. You\'ll work closely with designers and backend engineers to create delightful user experiences.',
    requirements: [
      '3+ years of frontend development experience',
      'Proficiency in React and modern JavaScript',
      'Experience with responsive design and CSS',
      'Familiarity with RESTful APIs',
      'Bachelor\'s degree in Computer Science or related field'
    ],
    logo: 'SH'
  },
  {
    id: '3',
    title: 'Junior React Developer',
    company: 'CodeCraft',
    location: 'New York, NY',
    type: 'Full-time',
    level: 'Junior',
    description: 'Start your career with us! We are looking for enthusiastic developers to join our mentorship program.',
    fullDescription: 'CodeCraft offers an excellent opportunity for junior developers to grow their skills in a supportive environment. You\'ll work on real projects while receiving guidance from senior engineers.',
    requirements: [
      '1-2 years of experience with React',
      'Basic understanding of HTML, CSS, and JavaScript',
      'Eagerness to learn and grow',
      'Good problem-solving skills',
      'Portfolio of personal projects'
    ],
    logo: 'CC'
  },
  {
    id: '4',
    title: 'UI/UX Frontend Developer',
    company: 'DesignFlow',
    location: 'Remote',
    type: 'Remote',
    level: 'Mid',
    description: 'Bring designs to life! Work closely with our design team to create pixel-perfect interfaces.',
    fullDescription: 'DesignFlow is looking for a developer with a keen eye for design. You\'ll bridge the gap between design and development, ensuring our products look and feel amazing.',
    requirements: [
      '3+ years of frontend development experience',
      'Strong CSS skills and attention to detail',
      'Experience with design tools (Figma, Sketch)',
      'Understanding of accessibility standards',
      'Experience with animation libraries'
    ],
    logo: 'DF'
  },
  {
    id: '5',
    title: 'Full Stack Developer (Frontend Focus)',
    company: 'DataDrive',
    location: 'Austin, TX',
    type: 'Full-time',
    level: 'Senior',
    description: 'Lead frontend architecture for our data analytics platform. Backend experience is a plus.',
    fullDescription: 'DataDrive is building the next generation of data analytics tools. We need a strong frontend developer who can also work on backend tasks when needed.',
    requirements: [
      '5+ years of frontend development experience',
      'Experience with React and Vue.js',
      'Knowledge of Node.js and databases',
      'Strong understanding of data visualization',
      'Experience leading technical projects'
    ],
    logo: 'DD'
  },
  {
    id: '6',
    title: 'React Native Developer',
    company: 'MobileFirst',
    location: 'Remote',
    type: 'Remote',
    level: 'Mid',
    description: 'Build cross-platform mobile applications using React Native and modern mobile development practices.',
    fullDescription: 'MobileFirst is revolutionizing mobile app development. Join us to create beautiful, performant mobile applications that work seamlessly across iOS and Android.',
    requirements: [
      '3+ years of React Native experience',
      'Understanding of mobile UI/UX principles',
      'Experience with native modules',
      'Familiarity with app store deployment',
      'Strong JavaScript/TypeScript skills'
    ],
    logo: 'MF'
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<'list' | 'details'>('list');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [jobType, setJobType] = useState<string>('all');
  const [level, setLevel] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleJobTypeChange = (type: string) => {
    setJobType(type);
  };

  const handleLevelChange = (newLevel: string) => {
    setLevel(newLevel);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setJobType('all');
    setLevel('all');
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setCurrentView('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedJob(null);
  };

  // Filter jobs based on search and filters
  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = jobType === 'all' || job.type === jobType;
    const matchesLevel = level === 'all' || job.level === level;
    
    return matchesSearch && matchesType && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar onSearch={handleSearch} searchQuery={searchQuery} />
      
      {currentView === 'list' ? (
        <main className="pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <SearchFilters
              searchQuery={searchQuery}
              jobType={jobType}
              level={level}
              onSearchChange={handleSearch}
              onJobTypeChange={handleJobTypeChange}
              onLevelChange={handleLevelChange}
              onClearFilters={handleClearFilters}
            />

            <div className="mt-8">
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map(i => (
                    <JobCardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredJobs.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="space-y-4">
                  {filteredJobs.map(job => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              )}
            </div>

            {filteredJobs.length > 0 && !isLoading && (
              <div className="mt-8 text-center text-gray-600">
                Showing {filteredJobs.length} of {mockJobs.length} jobs
              </div>
            )}
          </div>
        </main>
      ) : (
        <main className="pt-20">
          {selectedJob && (
            <JobDetails job={selectedJob} onBack={handleBackToList} />
          )}
        </main>
      )}
    </div>
  );
}
