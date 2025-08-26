const express = require('express');
const router = express.Router();

// Mock user data - in production, this would be stored in a database
const users = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    role: 'job_seeker',
    profile: {
      phone: '+91 9876543210',
      location: 'Bangalore, India',
      experience: '3 years',
      skills: ['JavaScript', 'React', 'Node.js'],
      resume: 'john-doe-resume.pdf'
    },
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'recruiter@techcorp.com',
    name: 'Sarah Wilson',
    role: 'recruiter',
    company: 'TechCorp Solutions',
    profile: {
      phone: '+91 9876543211',
      location: 'Mumbai, India',
      department: 'HR'
    },
    createdAt: '2024-01-01T00:00:00Z'
  }
];

// POST /api/auth/register - Register new user
router.post('/register', (req, res) => {
  try {
    const { email, name, password, role = 'job_seeker', company } = req.body;

    // Basic validation
    if (!email || !name || !password) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['email', 'name', 'password']
      });
    }

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(409).json({
        error: 'User already exists',
        email: email
      });
    }

    // Create new user
    const newUser = {
      id: (users.length + 1).toString(),
      email,
      name,
      role,
      company: role === 'recruiter' ? company : undefined,
      profile: {
        phone: '',
        location: '',
        experience: role === 'job_seeker' ? '' : undefined,
        skills: role === 'job_seeker' ? [] : undefined,
        department: role === 'recruiter' ? '' : undefined
      },
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Return user without sensitive data
    const { password: _, ...userResponse } = newUser;
    
    res.status(201).json({
      message: 'User registered successfully',
      user: userResponse,
      token: `mock-jwt-token-${newUser.id}` // In production, use proper JWT
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      error: 'Registration failed',
      message: error.message
    });
  }
});

// POST /api/auth/login - User login
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        error: 'Invalid credentials'
      });
    }

    // In production, verify password hash
    // For demo purposes, accept any password

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: user.company,
        profile: user.profile
      },
      token: `mock-jwt-token-${user.id}` // In production, use proper JWT
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Login failed',
      message: error.message
    });
  }
});

// GET /api/auth/profile - Get user profile
router.get('/profile', (req, res) => {
  try {
    // In production, extract user ID from JWT token
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        error: 'Authorization header required'
      });
    }

    // Mock token validation - extract user ID
    const token = authHeader.split(' ')[1];
    const userId = token.replace('mock-jwt-token-', '');
    
    const user = users.find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: user.company,
        profile: user.profile,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({
      error: 'Failed to fetch profile',
      message: error.message
    });
  }
});

// PUT /api/auth/profile - Update user profile
router.put('/profile', (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        error: 'Authorization header required'
      });
    }

    const token = authHeader.split(' ')[1];
    const userId = token.replace('mock-jwt-token-', '');
    
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      return res.status(404).json({
        error: 'User not found'
      });
    }

    // Update user profile
    const { name, profile } = req.body;
    if (name) users[userIndex].name = name;
    if (profile) {
      users[userIndex].profile = {
        ...users[userIndex].profile,
        ...profile
      };
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: users[userIndex].id,
        email: users[userIndex].email,
        name: users[userIndex].name,
        role: users[userIndex].role,
        company: users[userIndex].company,
        profile: users[userIndex].profile
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      error: 'Failed to update profile',
      message: error.message
    });
  }
});

// POST /api/auth/logout - User logout
router.post('/logout', (req, res) => {
  // In production, invalidate the JWT token
  res.json({
    message: 'Logout successful'
  });
});

module.exports = router;
