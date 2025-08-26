'use client'

import React from 'react'
import Link from 'next/link'
import { MapPin, Building2, Clock, BookmarkIcon, Share2 } from 'lucide-react'

interface JobCardProps {
  job: {
    id: string
    title: string
    company: string
    location: string
    experience: string
    salary: string
    description: string
    postedDate: string
    jobType: string
    skills: string[]
    logo?: string
  }
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const timeAgo = (date: string) => {
    const now = new Date()
    const posted = new Date(date)
    const diffTime = Math.abs(now.getTime() - posted.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return `${Math.ceil(diffDays / 30)} months ago`
  }

  return (
    <div className="job-card bg-white">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start space-x-3">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
            {job.logo ? (
              <img src={job.logo} alt={job.company} className="w-8 h-8 object-contain" />
            ) : (
              <Building2 size={24} className="text-gray-400" />
            )}
          </div>
          <div className="flex-1">
            <Link href={`/jobs/${job.id}`}>
              <h3 className="text-lg font-semibold text-gray-900 hover:text-naukri-blue transition-colors cursor-pointer line-clamp-2">
                {job.title}
              </h3>
            </Link>
            <p className="text-gray-600 font-medium">{job.company}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 text-gray-400 hover:text-naukri-blue transition-colors">
            <BookmarkIcon size={18} />
          </button>
          <button className="p-2 text-gray-400 hover:text-naukri-blue transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin size={16} className="mr-2 text-gray-400" />
          {job.location}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock size={16} className="mr-2 text-gray-400" />
          {job.experience} • {job.jobType}
        </div>
      </div>

      <p className="text-gray-700 text-sm line-clamp-3 mb-4">
        {job.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 3 && (
          <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
            +{job.skills.length - 3} more
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm font-semibold text-gray-900">{job.salary}</p>
          <p className="text-xs text-gray-500">{timeAgo(job.postedDate)}</p>
        </div>
        <Link href={`/jobs/${job.id}`}>
          <button className="bg-naukri-blue hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
            View Details
          </button>
        </Link>
      </div>
    </div>
  )
}

export default JobCard
