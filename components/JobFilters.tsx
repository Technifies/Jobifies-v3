'use client'

import React, { useState } from 'react'
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react'

interface FilterOption {
  label: string
  value: string
  count?: number
}

interface JobFiltersProps {
  isOpen: boolean
  onToggle: () => void
  filters: {
    location: string[]
    experience: string[]
    salary: string[]
    jobType: string[]
    company: string[]
    skills: string[]
  }
  onFilterChange: (filterType: string, value: string, isChecked: boolean) => void
  onClearAll: () => void
}

const JobFilters: React.FC<JobFiltersProps> = ({
  isOpen,
  onToggle,
  filters,
  onFilterChange,
  onClearAll
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['location', 'experience', 'salary'])
  )

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(section)) {
      newExpanded.delete(section)
    } else {
      newExpanded.add(section)
    }
    setExpandedSections(newExpanded)
  }

  const filterOptions = {
    location: [
      { label: 'Bangalore', value: 'bangalore', count: 2456 },
      { label: 'Mumbai', value: 'mumbai', count: 1890 },
      { label: 'Delhi', value: 'delhi', count: 1654 },
      { label: 'Hyderabad', value: 'hyderabad', count: 1234 },
      { label: 'Chennai', value: 'chennai', count: 987 },
      { label: 'Pune', value: 'pune', count: 765 },
      { label: 'Kolkata', value: 'kolkata', count: 543 },
      { label: 'Gurgaon', value: 'gurgaon', count: 432 }
    ],
    experience: [
      { label: 'Fresher (0-1 year)', value: '0-1', count: 1890 },
      { label: '1-3 years', value: '1-3', count: 3456 },
      { label: '3-5 years', value: '3-5', count: 2987 },
      { label: '5-10 years', value: '5-10', count: 2345 },
      { label: '10+ years', value: '10+', count: 876 }
    ],
    salary: [
      { label: 'Under ₹3 LPA', value: '0-3', count: 1234 },
      { label: '₹3-6 LPA', value: '3-6', count: 2345 },
      { label: '₹6-10 LPA', value: '6-10', count: 3456 },
      { label: '₹10-15 LPA', value: '10-15', count: 2987 },
      { label: '₹15-25 LPA', value: '15-25', count: 1876 },
      { label: 'Above ₹25 LPA', value: '25+', count: 987 }
    ],
    jobType: [
      { label: 'Full-time', value: 'full-time', count: 8976 },
      { label: 'Part-time', value: 'part-time', count: 1234 },
      { label: 'Contract', value: 'contract', count: 876 },
      { label: 'Freelance', value: 'freelance', count: 543 },
      { label: 'Internship', value: 'internship', count: 432 }
    ],
    company: [
      { label: 'TCS', value: 'tcs', count: 543 },
      { label: 'Infosys', value: 'infosys', count: 432 },
      { label: 'Wipro', value: 'wipro', count: 321 },
      { label: 'Accenture', value: 'accenture', count: 298 },
      { label: 'Cognizant', value: 'cognizant', count: 276 },
      { label: 'IBM', value: 'ibm', count: 234 }
    ],
    skills: [
      { label: 'JavaScript', value: 'javascript', count: 2345 },
      { label: 'React', value: 'react', count: 1876 },
      { label: 'Node.js', value: 'nodejs', count: 1543 },
      { label: 'Python', value: 'python', count: 2987 },
      { label: 'Java', value: 'java', count: 3456 },
      { label: 'SQL', value: 'sql', count: 2876 },
      { label: 'AWS', value: 'aws', count: 1987 },
      { label: 'Docker', value: 'docker', count: 876 }
    ]
  }

  const FilterSection = ({ 
    title, 
    options, 
    filterKey 
  }: { 
    title: string
    options: FilterOption[]
    filterKey: keyof typeof filters 
  }) => {
    const isExpanded = expandedSections.has(filterKey)
    const displayOptions = isExpanded ? options : options.slice(0, 5)

    return (
      <div className="border-b border-gray-200 pb-4">
        <button
          onClick={() => toggleSection(filterKey)}
          className="flex justify-between items-center w-full text-left font-semibold text-gray-900 mb-3"
        >
          {title}
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {isExpanded && (
          <div className="space-y-2">
            {displayOptions.map((option) => (
              <label key={option.value} className="flex items-center space-x-3 text-sm">
                <input
                  type="checkbox"
                  checked={filters[filterKey].includes(option.value)}
                  onChange={(e) => onFilterChange(filterKey, option.value, e.target.checked)}
                  className="rounded border-gray-300 text-naukri-blue focus:ring-naukri-blue"
                />
                <span className="text-gray-700">{option.label}</span>
                <span className="text-gray-400 ml-auto">({option.count})</span>
              </label>
            ))}
            {!isExpanded && options.length > 5 && (
              <button
                onClick={() => toggleSection(filterKey)}
                className="text-naukri-blue text-sm hover:underline"
              >
                +{options.length - 5} more
              </button>
            )}
          </div>
        )}
      </div>
    )
  }

  const hasActiveFilters = Object.values(filters).some(filterArray => filterArray.length > 0)

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={onToggle}
          className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-50"
        >
          <Filter size={16} />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="bg-naukri-blue text-white text-xs px-2 py-1 rounded-full">
              {Object.values(filters).reduce((sum, arr) => sum + arr.length, 0)}
            </span>
          )}
        </button>
      </div>

      {/* Desktop Sidebar / Mobile Overlay */}
      <div className={`
        ${isOpen ? 'block' : 'hidden lg:block'}
        lg:w-80 bg-white border border-gray-200 rounded-lg p-6 h-fit sticky top-24
        ${isOpen ? 'fixed inset-0 z-50 lg:relative lg:inset-auto' : ''}
      `}>
        {/* Mobile Header */}
        <div className="lg:hidden flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button onClick={onToggle} className="p-2">
            <X size={20} />
          </button>
        </div>

        {/* Filter Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold hidden lg:block">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={onClearAll}
              className="text-naukri-blue text-sm hover:underline"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Filter Sections */}
        <div className="space-y-6 max-h-96 lg:max-h-none overflow-y-auto">
          <FilterSection title="Location" options={filterOptions.location} filterKey="location" />
          <FilterSection title="Experience" options={filterOptions.experience} filterKey="experience" />
          <FilterSection title="Salary" options={filterOptions.salary} filterKey="salary" />
          <FilterSection title="Job Type" options={filterOptions.jobType} filterKey="jobType" />
          <FilterSection title="Company" options={filterOptions.company} filterKey="company" />
          <FilterSection title="Skills" options={filterOptions.skills} filterKey="skills" />
        </div>

        {/* Mobile Apply Button */}
        <div className="lg:hidden mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={onToggle}
            className="w-full bg-naukri-blue text-white py-3 rounded-lg font-medium"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Mobile Overlay Background */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}
    </>
  )
}

export default JobFilters
