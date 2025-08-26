const express = require('express');
const router = express.Router();

// Mock applications data
const applications = [
  {
    id: '1',
    jobId: '1',
    userId: '1',
    status: 'applied',
    appliedDate: '2024-01-16T09:00:00Z',
    coverLetter: 'I am excited to apply for this position...',
    resumeUrl: '/resumes/john-doe-resume.pdf'
  }
];

// POST /api/applications - Apply for a job
router.post('/', (req, res) => {
  try {
    const { jobId, coverLetter, resumeUrl } = req.body;
    
    // Get user ID from auth token (mock implementation)
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        error: 'Authorization required'
      });
    }

    const token = authHeader.split(' ')[1];
    const userId = token.replace('mock-jwt-token-', '');

    // Check if already applied
    const existingApplication = applications.find(app => 
      app.jobId === jobId && app.userId === userId
    );

    if (existingApplication) {
      return res.status(409).json({
        error: 'Already applied for this job',
        applicationId: existingApplication.id
      });
    }

    // Create new application
    const newApplication = {
      id: (applications.length + 1).toString(),
      jobId,
      userId,
      status: 'applied',
      appliedDate: new Date().toISOString(),
      coverLetter: coverLetter || '',
      resumeUrl: resumeUrl || ''
    };

    applications.push(newApplication);

    res.status(201).json({
      message: 'Application submitted successfully',
      application: newApplication
    });
  } catch (error) {
    console.error('Application error:', error);
    res.status(500).json({
      error: 'Failed to submit application',
      message: error.message
    });
  }
});

// GET /api/applications - Get user's applications
router.get('/', (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        error: 'Authorization required'
      });
    }

    const token = authHeader.split(' ')[1];
    const userId = token.replace('mock-jwt-token-', '');

    const userApplications = applications.filter(app => app.userId === userId);

    res.json({
      applications: userApplications,
      count: userApplications.length
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({
      error: 'Failed to fetch applications',
      message: error.message
    });
  }
});

// GET /api/applications/:id - Get specific application
router.get('/:id', (req, res) => {
  try {
    const application = applications.find(app => app.id === req.params.id);
    
    if (!application) {
      return res.status(404).json({
        error: 'Application not found'
      });
    }

    res.json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({
      error: 'Failed to fetch application',
      message: error.message
    });
  }
});

// PUT /api/applications/:id - Update application status (for recruiters)
router.put('/:id', (req, res) => {
  try {
    const { status } = req.body;
    const applicationIndex = applications.findIndex(app => app.id === req.params.id);
    
    if (applicationIndex === -1) {
      return res.status(404).json({
        error: 'Application not found'
      });
    }

    applications[applicationIndex].status = status;
    applications[applicationIndex].updatedDate = new Date().toISOString();

    res.json({
      message: 'Application status updated',
      application: applications[applicationIndex]
    });
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({
      error: 'Failed to update application',
      message: error.message
    });
  }
});

module.exports = router;
