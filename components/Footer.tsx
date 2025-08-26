'use client'

import React from 'react'
import Link from 'next/link'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="bg-naukri-blue text-white px-3 py-1 rounded-lg font-bold text-xl">
                Jobifies
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              India's leading job portal connecting millions of job seekers with top employers. 
              Find your dream career today.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For Job Seekers</h3>
            <ul className="space-y-2">
              <li><Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">Browse Jobs</Link></li>
              <li><Link href="/companies" className="text-gray-300 hover:text-white transition-colors">Browse Companies</Link></li>
              <li><Link href="/salary-guide" className="text-gray-300 hover:text-white transition-colors">Salary Guide</Link></li>
              <li><Link href="/career-advice" className="text-gray-300 hover:text-white transition-colors">Career Advice</Link></li>
              <li><Link href="/resume-builder" className="text-gray-300 hover:text-white transition-colors">Resume Builder</Link></li>
              <li><Link href="/job-alerts" className="text-gray-300 hover:text-white transition-colors">Job Alerts</Link></li>
              <li><Link href="/profile" className="text-gray-300 hover:text-white transition-colors">My Profile</Link></li>
            </ul>
          </div>

          {/* Employers */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For Employers</h3>
            <ul className="space-y-2">
              <li><Link href="/post-job" className="text-gray-300 hover:text-white transition-colors">Post a Job</Link></li>
              <li><Link href="/pricing" className="text-gray-300 hover:text-white transition-colors">Pricing Plans</Link></li>
              <li><Link href="/employer-dashboard" className="text-gray-300 hover:text-white transition-colors">Employer Dashboard</Link></li>
              <li><Link href="/candidate-search" className="text-gray-300 hover:text-white transition-colors">Search Candidates</Link></li>
              <li><Link href="/recruitment-solutions" className="text-gray-300 hover:text-white transition-colors">Recruitment Solutions</Link></li>
              <li><Link href="/employer-branding" className="text-gray-300 hover:text-white transition-colors">Employer Branding</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 mb-6">
              <li><Link href="/help" className="text-gray-300 hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
            </ul>
            
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <Mail size={16} className="mr-2" />
                <span className="text-sm">support@jobifies.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone size={16} className="mr-2" />
                <span className="text-sm">+91 80-4040-3000</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin size={16} className="mr-2" />
                <span className="text-sm">Bangalore, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Jobifies. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
                Sitemap
              </Link>
              <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
                Accessibility
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
