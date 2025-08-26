'use client'

import React, { useState } from 'react'
import { Search, MapPin, Briefcase } from 'lucide-react'

const Hero = () => {
  const [searchData, setSearchData] = useState({
    keywords: '',
    location: '',
    experience: ''
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle search logic
    console.log('Search data:', searchData)
  }

  const popularSearches = [
    'Software Engineer', 'Data Scientist', 'Product Manager', 'UI/UX Designer',
    'Digital Marketing', 'Sales Executive', 'Business Analyst', 'DevOps Engineer'
  ]

  const topCompanies = [
    { name: 'TCS', logo: '/companies/tcs.png' },
    { name: 'Infosys', logo: '/companies/infosys.png' },
    { name: 'Wipro', logo: '/companies/wipro.png' },
    { name: 'Accenture', logo: '/companies/accenture.png' },
    { name: 'Amazon', logo: '/companies/amazon.png' },
    { name: 'Google', logo: '/companies/google.png' }
  ]

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Find your{' '}
            <span className="text-naukri-blue">dream job</span>{' '}
            today
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover opportunities with top companies. Get hired by the best organizations 
            and build your career with confidence.
          </p>
          
          {/* Job Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12 text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-naukri-blue">50K+</div>
              <div className="text-gray-600">Active Jobs</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-naukri-blue">30K+</div>
              <div className="text-gray-600">Companies</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-naukri-blue">2M+</div>
              <div className="text-gray-600">Job Seekers</div>
            </div>
          </div>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={searchData.keywords}
                  onChange={(e) => setSearchData({ ...searchData, keywords: e.target.value })}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-naukri-blue focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            <div>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Location"
                  value={searchData.location}
                  onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-naukri-blue focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            <div>
              <button
                type="submit"
                className="w-full bg-naukri-blue hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                <Search size={20} className="mr-2" />
                Search Jobs
              </button>
            </div>
          </div>
          
          {/* Experience Filter */}
          <div className="mt-4">
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={searchData.experience}
                onChange={(e) => setSearchData({ ...searchData, experience: e.target.value })}
                className="w-full md:w-auto pl-12 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-naukri-blue focus:border-transparent outline-none"
              >
                <option value="">Select Experience</option>
                <option value="0-1">Fresher (0-1 year)</option>
                <option value="1-3">1-3 years</option>
                <option value="3-5">3-5 years</option>
                <option value="5-10">5-10 years</option>
                <option value="10+">10+ years</option>
              </select>
            </div>
          </div>
        </form>

        {/* Popular Searches */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">Popular Searches</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {popularSearches.map((search, index) => (
              <button
                key={index}
                className="bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-full border border-gray-200 transition-colors duration-200"
              >
                {search}
              </button>
            ))}
          </div>
        </div>

        {/* Top Companies */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Companies Hiring</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {topCompanies.map((company, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="w-12 h-12 bg-gray-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <span className="text-sm font-semibold text-gray-600">{company.name.charAt(0)}</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{company.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
