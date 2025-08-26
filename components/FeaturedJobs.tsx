'use client'

import React from 'react'
import Link from 'next/link'
import JobCard from './JobCard'
import { ArrowRight } from 'lucide-react'

const FeaturedJobs = () => {
  // Mock job data - in a real app, this would come from an API
  const featuredJobs = [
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
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Jobs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover hand-picked opportunities from top companies across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/jobs">
            <button className="inline-flex items-center bg-naukri-blue hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              View All Jobs
              <ArrowRight size={20} className="ml-2" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedJobs
