const express = require('express');
const router = express.Router();

// Mock job data - in production, this would come from a database
const jobs = [
  {
    id: '1',
    title: 'Senior Software Engineer - Full Stack',
    company: 'TechCorp Solutions',
    location: 'Bangalore, India',
    experience: '3-6 years',
    salary: '₹15-25 LPA',
    description: 'We are looking for a skilled full-stack developer to join our dynamic team. You will be responsible for developing and maintaining web applications using modern technologies including React, Node.js, and cloud platforms.',
    requirements: [
      'Bachelor\'s degree in Computer Science or related field',
      '3+ years of experience in full-stack development',
      'Proficiency in React, Node.js, and TypeScript',
      'Experience with cloud platforms (AWS/Azure)',
      'Strong problem-solving skills'
    ],
    responsibilities: [
      'Develop and maintain web applications',
      'Collaborate with cross-functional teams',
      'Write clean, maintainable code',
      'Participate in code reviews',
      'Optimize applications for performance'
    ],
    postedDate: '2024-01-15T10:00:00Z',
    expiryDate: '2024-02-15T23:59:59Z',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'],
    companyLogo: '/companies/techcorp.png',
    isActive: true,
    applicationCount: 45
  },
  {
    id: '2',
    title: 'Product Manager - Growth',
    company: 'StartupXYZ',
    location: 'Mumbai, India',
    experience: '4-7 years',
    salary: '₹20-35 LPA',
    description: 'Lead product strategy and growth initiatives for our fast-growing SaaS platform. Work with cross-functional teams to drive user acquisition and retention.',
    requirements: [
      'MBA or equivalent experience',
      '4+ years in product management',
      'Experience with growth metrics and analytics',
      'Strong communication skills',
      'Experience with A/B testing'
    ],
    responsibilities: [
      'Define product roadmap and strategy',
      'Analyze user behavior and metrics',
      'Lead growth experiments',
      'Collaborate with engineering and design teams',
      'Present insights to stakeholders'
    ],
    postedDate: '2024-01-14T09:30:00Z',
    expiryDate: '2024-02-14T23:59:59Z',
    jobType: 'Full-time',
    workMode: 'Remote',
    skills: ['Product Management', 'Analytics', 'Growth Hacking', 'SQL', 'A/B Testing'],
    companyLogo: '/companies/startupxyz.png',
    isActive: true,
    applicationCount: 32
  },
  {
    id: '3',
    title: 'Data Scientist - Machine Learning',
    company: 'AI Innovations Ltd',
    location: 'Hyderabad, India',
    experience: '2-5 years',
    salary: '₹12-22 LPA',
    description: 'Join our AI team to build cutting-edge machine learning models. Work on exciting projects involving computer vision, NLP, and predictive analytics.',
    requirements: [
      'Master\'s in Data Science, AI, or related field',
      '2+ years of ML experience',
      'Proficiency in Python and ML libraries',
      'Experience with deep learning frameworks',
      'Strong statistical background'
    ],
    responsibilities: [
      'Develop machine learning models',
      'Analyze large datasets',
      'Implement ML pipelines',
      'Research new algorithms',
      'Present findings to stakeholders'
    ],
    postedDate: '2024-01-13T14:15:00Z',
    expiryDate: '2024-02-13T23:59:59Z',
    jobType: 'Full-time',
    workMode: 'On-site',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Deep Learning'],
    companyLogo: '/companies/ai-innovations.png',
    isActive: true,
    applicationCount: 67
  }
];

// GET /api/jobs - Get all jobs with filtering and pagination
router.get('/', (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      location,
      experience,
      salary,
      jobType,
      company,
      skills,
      sortBy = 'relevance'
    } = req.query;

    let filteredJobs = [...jobs];

    // Apply filters
    if (search) {
      const searchLower = search.toLowerCase();
      filteredJobs = filteredJobs.filter(job =>
        job.title.toLowerCase().includes(searchLower) ||
        job.company.toLowerCase().includes(searchLower) ||
        job.description.toLowerCase().includes(searchLower)
      );
    }

    if (location) {
      filteredJobs = filteredJobs.filter(job =>
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (experience) {
      const expArray = Array.isArray(experience) ? experience : [experience];
      filteredJobs = filteredJobs.filter(job =>
        expArray.includes(job.experience)
      );
    }

    if (jobType) {
      const typeArray = Array.isArray(jobType) ? jobType : [jobType];
      filteredJobs = filteredJobs.filter(job =>
        typeArray.includes(job.jobType.toLowerCase().replace(' ', '-'))
      );
    }

    if (company) {
      const companyArray = Array.isArray(company) ? company : [company];
      filteredJobs = filteredJobs.filter(job =>
        companyArray.some(comp => job.company.toLowerCase().includes(comp.toLowerCase()))
      );
    }

    if (skills) {
      const skillsArray = Array.isArray(skills) ? skills : [skills];
      filteredJobs = filteredJobs.filter(job =>
        skillsArray.some(skill =>
          job.skills.some(jobSkill =>
            jobSkill.toLowerCase().includes(skill.toLowerCase())
          )
        )
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'date':
        filteredJobs.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
        break;
      case 'salary':
        filteredJobs.sort((a, b) => {
          const aMax = parseInt(a.salary.split('-')[1].replace(/\D/g, ''));
          const bMax = parseInt(b.salary.split('-')[1].replace(/\D/g, ''));
          return bMax - aMax;
        });
        break;
      case 'company':
        filteredJobs.sort((a, b) => a.company.localeCompare(b.company));
        break;
      default: // relevance
        // Keep original order for relevance
        break;
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

    res.json({
      jobs: paginatedJobs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(filteredJobs.length / limit),
        totalJobs: filteredJobs.length,
        hasNextPage: endIndex < filteredJobs.length,
        hasPrevPage: page > 1
      },
      filters: {
        applied: {
          search: search || null,
          location: location || null,
          experience: experience || null,
          salary: salary || null,
          jobType: jobType || null,
          company: company || null,
          skills: skills || null
        }
      }
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({
      error: 'Failed to fetch jobs',
      message: error.message
    });
  }
});

// GET /api/jobs/:id - Get specific job details
router.get('/:id', (req, res) => {
  try {
    const job = jobs.find(j => j.id === req.params.id);
    
    if (!job) {
      return res.status(404).json({
        error: 'Job not found',
        id: req.params.id
      });
    }

    res.json(job);
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({
      error: 'Failed to fetch job details',
      message: error.message
    });
  }
});

// GET /api/jobs/featured - Get featured jobs
router.get('/featured/list', (req, res) => {
  try {
    const featuredJobs = jobs
      .filter(job => job.isActive)
      .sort((a, b) => b.applicationCount - a.applicationCount)
      .slice(0, 6);

    res.json({
      jobs: featuredJobs,
      count: featuredJobs.length
    });
  } catch (error) {
    console.error('Error fetching featured jobs:', error);
    res.status(500).json({
      error: 'Failed to fetch featured jobs',
      message: error.message
    });
  }
});

// GET /api/jobs/stats - Get job statistics
router.get('/stats/overview', (req, res) => {
  try {
    const stats = {
      totalJobs: jobs.filter(job => job.isActive).length,
      totalCompanies: [...new Set(jobs.map(job => job.company))].length,
      totalApplications: jobs.reduce((sum, job) => sum + job.applicationCount, 0),
      jobsByLocation: jobs.reduce((acc, job) => {
        const location = job.location.split(',')[0];
        acc[location] = (acc[location] || 0) + 1;
        return acc;
      }, {}),
      jobsByExperience: jobs.reduce((acc, job) => {
        acc[job.experience] = (acc[job.experience] || 0) + 1;
        return acc;
      }, {}),
      jobsByType: jobs.reduce((acc, job) => {
        acc[job.jobType] = (acc[job.jobType] || 0) + 1;
        return acc;
      }, {})
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching job stats:', error);
    res.status(500).json({
      error: 'Failed to fetch job statistics',
      message: error.message
    });
  }
});

module.exports = router;
