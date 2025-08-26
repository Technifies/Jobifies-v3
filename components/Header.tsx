'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Search, Menu, X, User, Building2, Heart, Bell } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="bg-naukri-blue text-white px-3 py-1 rounded-lg font-bold text-xl">
                Jobifies
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/jobs" className="text-gray-700 hover:text-naukri-blue transition-colors">
              Jobs
            </Link>
            <Link href="/companies" className="text-gray-700 hover:text-naukri-blue transition-colors">
              Companies
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-naukri-blue transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-naukri-blue transition-colors">
              About
            </Link>
          </nav>

          {/* Desktop Auth & Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-naukri-blue transition-colors">
              <Bell size={20} />
            </button>
            <button className="p-2 text-gray-500 hover:text-naukri-blue transition-colors">
              <Heart size={20} />
            </button>
            <Link href="/login" className="text-gray-700 hover:text-naukri-blue transition-colors">
              Login
            </Link>
            <Link href="/register" className="btn-primary">
              Register
            </Link>
            <Link href="/employer" className="flex items-center text-naukri-orange hover:text-orange-600 transition-colors">
              <Building2 size={18} className="mr-1" />
              For Employers
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-500 hover:text-naukri-blue"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              <Link href="/jobs" className="block px-3 py-2 text-gray-700 hover:text-naukri-blue">
                Jobs
              </Link>
              <Link href="/companies" className="block px-3 py-2 text-gray-700 hover:text-naukri-blue">
                Companies
              </Link>
              <Link href="/services" className="block px-3 py-2 text-gray-700 hover:text-naukri-blue">
                Services
              </Link>
              <Link href="/about" className="block px-3 py-2 text-gray-700 hover:text-naukri-blue">
                About
              </Link>
              <div className="border-t border-gray-200 pt-3">
                <Link href="/login" className="block px-3 py-2 text-gray-700 hover:text-naukri-blue">
                  Login
                </Link>
                <Link href="/register" className="block px-3 py-2 text-gray-700 hover:text-naukri-blue">
                  Register
                </Link>
                <Link href="/employer" className="block px-3 py-2 text-naukri-orange hover:text-orange-600">
                  For Employers
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
