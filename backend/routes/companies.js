const express = require('express');
const router = express.Router();

// Mock company data
const companies = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    logo: '/companies/techcorp.png',
    website: 'https://techcorp.com',
    industry: 'Information Technology',
    size: '1000-5000',
    location: 'Bangalore, India',
    description: 'Leading technology solutions provider specializing in cloud computing, AI, and enterprise software development.',
    founded: '2010',
    headquarters: 'Bangalore, Karnataka, India',
    specialties: ['Cloud Computing', 'AI/ML', 'Enterprise Software', 'Mobile Development'],
    benefits: ['Health Insurance', 'Work from Home', 'Flexible Hours', 'Learning Budget'],
    openJobs: 12,
    totalEmployees: 2500,
    rating: 4.2,
    reviews: 156
  },
  {
    id: '2',
    name: 'StartupXYZ',
    logo: '/companies/startupxyz.png',
    website: 'https://startupxyz.com',
    industry: 'Software as a Service',
    size: '50-200',
    location: 'Mumbai, India',
    description: 'Fast-growing SaaS company building next-generation productivity tools for modern teams.',
    founded: '2018',
    headquarters: 'Mumbai, Maharashtra, India',
    specialties: ['SaaS Products', 'Team Collaboration', 'Productivity Tools', 'Growth Marketing'],
    benefits: ['Equity Options', 'Remote Work', 'Unlimited PTO', 'Professional Development'],
    openJobs: 8,
    totalEmployees: 120,
    rating: 4.5,
    reviews: 34
  },
  {
    id: '3',
    name: 'AI Innovations Ltd',
    logo: '/companies/ai-innovations.png',
    website: 'https://ai-innovations.com',
    industry: 'Artificial Intelligence',
    size: '200-1000',
    location: 'Hyderabad, India',
    description: 'Pioneering AI research and development company creating intelligent solutions for various industries.',
    founded: '2015',
    headquarters: 'Hyderabad, Telangana, India',
    specialties: ['Machine Learning', 'Computer Vision', 'Natural Language Processing', 'Robotics'],
    benefits: ['Research Budget', 'Conference Attendance', 'Patent Bonuses', 'Flexible Schedule'],
    openJobs: 15,
    totalEmployees: 450,
    rating: 4.4,
    reviews: 89
  }
];

// GET /api/companies - Get all companies
router.get('/', (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      industry,
      size,
      location,
      sortBy = 'name'
    } = req.query;

    let filteredCompanies = [...companies];

    // Apply filters
    if (search) {
      const searchLower = search.toLowerCase();
      filteredCompanies = filteredCompanies.filter(company =>
        company.name.toLowerCase().includes(searchLower) ||
        company.description.toLowerCase().includes(searchLower) ||
        company.specialties.some(specialty => 
          specialty.toLowerCase().includes(searchLower)
        )
      );
    }

    if (industry) {
      filteredCompanies = filteredCompanies.filter(company =>
        company.industry.toLowerCase().includes(industry.toLowerCase())
      );
    }

    if (size) {
      filteredCompanies = filteredCompanies.filter(company =>
        company.size === size
      );
    }

    if (location) {
      filteredCompanies = filteredCompanies.filter(company =>
        company.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'rating':
        filteredCompanies.sort((a, b) => b.rating - a.rating);
        break;
      case 'jobs':
        filteredCompanies.sort((a, b) => b.openJobs - a.openJobs);
        break;
      case 'size':
        filteredCompanies.sort((a, b) => b.totalEmployees - a.totalEmployees);
        break;
      default: // name
        filteredCompanies.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedCompanies = filteredCompanies.slice(startIndex, endIndex);

    res.json({
      companies: paginatedCompanies,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredCompanies.length / limit),
        totalCompanies: filteredCompanies.length,
        hasNextPage: endIndex < filteredCompanies.length,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching companies:', error);
    res.status(500).json({
      error: 'Failed to fetch companies',
      message: error.message
    });
  }
});

// GET /api/companies/:id - Get specific company details
router.get('/:id', (req, res) => {
  try {
    const company = companies.find(c => c.id === req.params.id);
    
    if (!company) {
      return res.status(404).json({
        error: 'Company not found',
        id: req.params.id
      });
    }

    res.json(company);
  } catch (error) {
    console.error('Error fetching company:', error);
    res.status(500).json({
      error: 'Failed to fetch company details',
      message: error.message
    });
  }
});

// GET /api/companies/:id/jobs - Get jobs for a specific company
router.get('/:id/jobs', (req, res) => {
  try {
    const company = companies.find(c => c.id === req.params.id);
    
    if (!company) {
      return res.status(404).json({
        error: 'Company not found',
        id: req.params.id
      });
    }

    // In a real application, this would query the jobs database
    // For now, return mock data
    const companyJobs = [
      {
        id: '1',
        title: 'Senior Software Engineer',
        department: 'Engineering',
        location: company.location,
        experience: '3-6 years',
        salary: '₹15-25 LPA',
        jobType: 'Full-time',
        postedDate: '2024-01-15T10:00:00Z'
      }
    ];

    res.json({
      company: {
        id: company.id,
        name: company.name,
        logo: company.logo
      },
      jobs: companyJobs,
      totalJobs: companyJobs.length
    });
  } catch (error) {
    console.error('Error fetching company jobs:', error);
    res.status(500).json({
      error: 'Failed to fetch company jobs',
      message: error.message
    });
  }
});

// GET /api/companies/featured - Get featured companies
router.get('/featured/list', (req, res) => {
  try {
    const featuredCompanies = companies
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);

    res.json({
      companies: featuredCompanies,
      count: featuredCompanies.length
    });
  } catch (error) {
    console.error('Error fetching featured companies:', error);
    res.status(500).json({
      error: 'Failed to fetch featured companies',
      message: error.message
    });
  }
});

module.exports = router;
