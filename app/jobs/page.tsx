'use client'

import React, { useState, useMemo } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import JobFilters from '../../components/JobFilters'
import JobCard from '../../components/JobCard'
import Pagination from '../../components/Pagination'
import { Search, MapPin, SlidersHorizontal, Grid, List } from 'lucide-react'

const JobsPage = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('relevance')
  const [searchData, setSearchData] = useState({
    keywords: '',
    location: ''
  })
  
  const [filters, setFilters] = useState({
    location: [] as string[],
    experience: [] as string[],
    salary: [] as string[],
    jobType: [] as string[],
    company: [] as string[],
    skills: [] as string[]
  })

  const jobsPerPage = 12

  // Mock jobs data
  const allJobs = [
    {
      id: '1',
      title: 'Senior Software Engineer - Full Stack',
      company: 'TechCorp Solutions',
      location: 'Bangalore, India',
      experience: '3-6 years',
      salary: '₹15-25 LPA',
      description: 'We are looking for a skilled full-stack developer to join our dynamic team. You will be responsible for developing and maintaining web applications using modern technologies.',
      postedDate: '2024-01-15',
      jobType: 'Full-time',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS']
    },
    {
      id: '2',
      title: 'Product Manager - Growth',
      company: 'StartupXYZ',
      location: 'Mumbai, India',
      experience: '4-7 years',
      salary: '₹20-35 LPA',
      description: 'Lead product strategy and growth initiatives for our fast-growing SaaS platform. Work with cross-functional teams to drive user acquisition and retention.',
      postedDate: '2024-01-14',
      jobType: 'Full-time',
      skills: ['Product Management', 'Analytics', 'Growth Hacking', 'SQL', 'A/B Testing']
    },
    {
      id: '3',
      title: 'Data Scientist - Machine Learning',
      company: 'AI Innovations Ltd',
      location: 'Hyderabad, India',
      experience: '2-5 years',
      salary: '₹12-22 LPA',
      description: 'Join our AI team to build cutting-edge machine learning models. Work on exciting projects involving computer vision, NLP, and predictive analytics.',
      postedDate: '2024-01-13',
      jobType: 'Full-time',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Deep Learning']
    },
    {
      id: '4',
      title: 'UX/UI Designer - Senior',
      company: 'Design Studio Pro',
      location: 'Pune, India',
      experience: '3-6 years',
      salary: '₹10-18 LPA',
      description: 'Create beautiful and intuitive user experiences for web and mobile applications. Collaborate with product and engineering teams to bring designs to life.',
      postedDate: '2024-01-12',
      jobType: 'Full-time',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems']
    },
    {
      id: '5',
      title: 'DevOps Engineer - Cloud Infrastructure',
      company: 'CloudTech Systems',
      location: 'Delhi, India',
      experience: '3-7 years',
      salary: '₹14-26 LPA',
      description: 'Build and maintain scalable cloud infrastructure. Implement CI/CD pipelines and ensure high availability of our production systems.',
      postedDate: '2024-01-11',
      jobType: 'Full-time',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins']
    },
    {
      id: '6',
      title: 'Business Analyst - Fintech',
      company: 'FinanceFirst Solutions',
      location: 'Chennai, India',
      experience: '2-4 years',
      salary: '₹8-15 LPA',
      description: 'Analyze business requirements and processes in the fintech domain. Work with stakeholders to identify opportunities for improvement and growth.',
      postedDate: '2024-01-10',
      jobType: 'Full-time',
      skills: ['Business Analysis', 'SQL', 'Excel', 'Financial Modeling', 'Agile']
    },
    // Add more jobs to demonstrate pagination
    ...Array.from({ length: 30 }, (_, i) => ({
      id: `${i + 7}`,
      title: `Software Engineer ${i + 1}`,
      company: `Tech Company ${i + 1}`,
      location: 'Bangalore, India',
      experience: '2-5 years',
      salary: '₹10-20 LPA',
      description: 'Exciting opportunity to work with cutting-edge technologies and solve complex problems.',
      postedDate: '2024-01-09',
      jobType: 'Full-time',
      skills: ['JavaScript', 'React', 'Python', 'AWS']
    }))
  ]

  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => {
      // Apply search filters
      if (searchData.keywords && !job.title.toLowerCase().includes(searchData.keywords.toLowerCase()) &&
          !job.company.toLowerCase().includes(searchData.keywords.toLowerCase())) {
        return false
      }
      
      if (searchData.location && !job.location.toLowerCase().includes(searchData.location.toLowerCase())) {
        return false
      }

      // Apply other filters
      if (filters.location.length > 0 && !filters.location.some(loc => 
        job.location.toLowerCase().includes(loc.toLowerCase()))) {
        return false
      }

      if (filters.experience.length > 0 && !filters.experience.includes(job.experience)) {
        return false
      }

      if (filters.jobType.length > 0 && !filters.jobType.includes(job.jobType.toLowerCase().replace('-', '-'))) {
        return false
      }

      return true
    })
  }, [searchData, filters, allJobs])

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage)
  const currentJobs = filteredJobs.slice(
    (currentPage - 1) * jobsPerPage,
    currentPage * jobsPerPage
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentPage(1)
  }

  const handleFilterChange = (filterType: string, value: string, isChecked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: isChecked
        ? [...prev[filterType as keyof typeof prev], value]
        : prev[filterType as keyof typeof prev].filter(item => item !== value)
    }))
    setCurrentPage(1)
  }

  const handleClearAllFilters = () => {
    setFilters({
      location: [],
      experience: [],
      salary: [],
      jobType: [],
      company: [],
      skills: []
    })
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Search Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={searchData.keywords}
                  onChange={(e) => setSearchData({ ...searchData, keywords: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-naukri-blue focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div className="md:w-64">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Location"
                  value={searchData.location}
                  onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-naukri-blue focus:border-transparent outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="bg-naukri-blue hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <JobFilters
              isOpen={isFiltersOpen}
              onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAllFilters}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {filteredJobs.length} Jobs Found
                </h1>
                <p className="text-gray-600">
                  {searchData.keywords && `for "${searchData.keywords}"`}
                  {searchData.location && ` in ${searchData.location}`}
                </p>
              </div>

              <div className="flex items-center space-x-4">
                {/* View Mode Toggle */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-naukri-blue text-white' : 'text-gray-600'}`}
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-naukri-blue text-white' : 'text-gray-600'}`}
                  >
                    <List size={16} />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-naukri-blue focus:border-transparent outline-none"
                >
                  <option value="relevance">Most Relevant</option>
                  <option value="date">Most Recent</option>
                  <option value="salary">Highest Salary</option>
                  <option value="company">Company A-Z</option>
                </select>
              </div>
            </div>

            {/* Jobs Grid */}
            <div className={`
              ${viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6' 
                : 'space-y-4'
              }
              mb-8
            `}>
              {currentJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {/* No Results */}
            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or filters to find more results.
                </p>
                <button
                  onClick={handleClearAllFilters}
                  className="btn-primary"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredJobs.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalJobs={filteredJobs.length}
                jobsPerPage={jobsPerPage}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default JobsPage
