'use client'

import React from 'react'
import Link from 'next/link'
import { 
  Code, 
  Briefcase, 
  TrendingUp, 
  Palette, 
  Shield, 
  Stethoscope, 
  GraduationCap, 
  Building2,
  Users,
  Calculator,
  Megaphone,
  Wrench
} from 'lucide-react'

const Categories = () => {
  const categories = [
    {
      icon: Code,
      name: 'IT & Software',
      jobCount: '15,420',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: TrendingUp,
      name: 'Sales & Marketing',
      jobCount: '8,230',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Briefcase,
      name: 'Business & Consulting',
      jobCount: '5,890',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Palette,
      name: 'Design & Creative',
      jobCount: '3,450',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: Building2,
      name: 'Engineering',
      jobCount: '7,650',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Users,
      name: 'Human Resources',
      jobCount: '2,340',
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      icon: Calculator,
      name: 'Finance & Accounting',
      jobCount: '4,120',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      icon: Stethoscope,
      name: 'Healthcare',
      jobCount: '6,780',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: GraduationCap,
      name: 'Education',
      jobCount: '3,290',
      color: 'bg-teal-100 text-teal-600'
    },
    {
      icon: Megaphone,
      name: 'Media & Communications',
      jobCount: '1,890',
      color: 'bg-cyan-100 text-cyan-600'
    },
    {
      icon: Shield,
      name: 'Government',
      jobCount: '2,560',
      color: 'bg-gray-100 text-gray-600'
    },
    {
      icon: Wrench,
      name: 'Manufacturing',
      jobCount: '4,890',
      color: 'bg-amber-100 text-amber-600'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse Jobs by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find opportunities in your field of expertise across various industries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Link key={index} href={`/jobs?category=${encodeURIComponent(category.name)}`}>
                <div className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-naukri-blue transition-all duration-300 cursor-pointer">
                  <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-naukri-blue transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {category.jobCount} jobs available
                  </p>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/categories">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              View All Categories
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Categories
