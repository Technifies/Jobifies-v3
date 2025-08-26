# Jobifies Backend API

REST API backend for the Jobifies job portal platform.

## 🚀 Quick Start

### Local Development
```bash
cd backend
npm install
npm run dev
```

### Production Deployment on Render
1. Connect GitHub repository to Render
2. Set root directory to `backend`
3. Configure environment variables
4. Deploy

## 📊 API Documentation

### Base URL
- **Development**: `http://localhost:3001`
- **Production**: `https://your-app.render.com`

### Authentication
All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer your-jwt-token
```

### Endpoints

#### Health Check
- **GET** `/api/health` - Server health status

#### Jobs
- **GET** `/api/jobs` - List jobs with filtering and pagination
- **GET** `/api/jobs/:id` - Get job details
- **GET** `/api/jobs/featured/list` - Get featured jobs
- **GET** `/api/jobs/stats/overview` - Get job statistics

#### Authentication
- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - User login
- **GET** `/api/auth/profile` - Get user profile (protected)
- **PUT** `/api/auth/profile` - Update user profile (protected)
- **POST** `/api/auth/logout` - User logout

#### Companies
- **GET** `/api/companies` - List companies
- **GET** `/api/companies/:id` - Get company details
- **GET** `/api/companies/:id/jobs` - Get company jobs
- **GET** `/api/companies/featured/list` - Get featured companies

#### Applications
- **POST** `/api/applications` - Apply for a job (protected)
- **GET** `/api/applications` - Get user applications (protected)
- **GET** `/api/applications/:id` - Get application details (protected)
- **PUT** `/api/applications/:id` - Update application status (protected)

## 🔧 Environment Variables

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=3001
NODE_ENV=production

# Frontend Configuration
FRONTEND_URL=https://your-netlify-app.netlify.app

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Database Configuration (optional)
MONGODB_URI=mongodb://localhost:27017/jobifies

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-email-password
```

## 🛡️ Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing protection
- **Rate Limiting**: API rate limiting (100 requests per 15 minutes)
- **Input Validation**: Request validation and sanitization
- **JWT Authentication**: Secure token-based authentication

## 📁 Project Structure

```
backend/
├── routes/
│   ├── jobs.js          # Job-related endpoints
│   ├── auth.js          # Authentication endpoints
│   ├── companies.js     # Company-related endpoints
│   └── applications.js  # Application endpoints
├── server.js            # Express server setup
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🔄 API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "data": {...},
  "message": "Success message",
  "pagination": {...}  // For paginated responses
}
```

### Error Response
```json
{
  "error": "Error type",
  "message": "Detailed error message",
  "path": "/api/endpoint",
  "method": "GET"
}
```

## 📝 Example Requests

### Get Jobs with Filters
```bash
curl -X GET "http://localhost:3001/api/jobs?search=developer&location=bangalore&page=1&limit=10"
```

### Register User
```bash
curl -X POST "http://localhost:3001/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "John Doe",
    "password": "securepassword",
    "role": "job_seeker"
  }'
```

### Apply for Job
```bash
curl -X POST "http://localhost:3001/api/applications" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-jwt-token" \
  -d '{
    "jobId": "1",
    "coverLetter": "I am interested in this position..."
  }'
```

## 🚀 Deployment on Render

### Step 1: Create Web Service
1. Go to [Render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository

### Step 2: Configure Service
- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Node Version**: 18 or higher

### Step 3: Environment Variables
Add the following environment variables in Render dashboard:
- `NODE_ENV=production`
- `PORT=3001` (Render will override this)
- `FRONTEND_URL=https://your-netlify-app.netlify.app`
- `JWT_SECRET=your-secret-key`

### Step 4: Deploy
Click "Create Web Service" and Render will automatically deploy your API.

## 📊 Monitoring

The API includes built-in health checks and logging:
- Health endpoint: `/api/health`
- Request logging in development mode
- Error handling and reporting

## 🔧 Development

### Running Tests
```bash
npm test
```

### Code Linting
```bash
npm run lint
```

### Database Migration (Future)
```bash
npm run migrate
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.
