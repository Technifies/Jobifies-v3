# Jobifies - Modern Job Portal

A modern, full-featured job portal built with Next.js (frontend) and Node.js (backend), designed to connect job seekers with top employers.

## 🚀 Features

### For Job Seekers
- **Smart Job Search**: Advanced search with filters for location, experience, salary, and skills
- **Job Recommendations**: AI-powered job suggestions based on profile and preferences
- **Easy Application Process**: One-click apply with saved profiles and resumes
- **Application Tracking**: Track all your job applications in one place
- **Company Profiles**: Research companies with detailed information and reviews

### For Employers
- **Job Posting**: Easy-to-use job posting interface with rich descriptions
- **Candidate Management**: Manage applications and communicate with candidates
- **Company Branding**: Showcase your company culture and benefits
- **Analytics**: Track job performance and candidate engagement

### Platform Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Real-time Notifications**: Stay updated with instant notifications
- **Advanced Filtering**: Filter jobs by multiple criteria simultaneously
- **Modern UI/UX**: Clean, intuitive interface with smooth animations

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Framer Motion** - Smooth animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database (optional)
- **JWT** - Authentication
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 📦 Deployment

### Frontend (Netlify)

1. **Connect GitHub Repository**
   - Link your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `out`

2. **Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.render.com/api
   ```

3. **Build Settings**
   - The project is configured for static export
   - Netlify will automatically deploy on every push to main branch

### Backend (Render)

1. **Create Web Service**
   - Connect your GitHub repository
   - Select the `backend` folder as root directory
   - Set build command: `npm install`
   - Set start command: `npm start`

2. **Environment Variables**
   ```
   NODE_ENV=production
   PORT=3001
   FRONTEND_URL=https://your-netlify-app.netlify.app
   JWT_SECRET=your-super-secret-jwt-key
   ```

3. **Auto-Deploy**
   - Render will automatically deploy on every push to main branch

## 🚀 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/jobifies-v3.git
   cd jobifies-v3
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Set up environment variables**
   ```bash
   # Frontend (.env.local)
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   
   # Backend (backend/.env)
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   JWT_SECRET=your-development-secret
   ```

5. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

6. **Start the frontend development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## 📁 Project Structure

```
jobifies-v3/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   └── jobs/             # Jobs pages
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   ├── JobCard.tsx       # Job listing card
│   ├── JobFilters.tsx    # Job filters sidebar
│   └── ...
├── backend/              # Backend API
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── package.json     # Backend dependencies
├── netlify.toml         # Netlify configuration
├── next.config.js       # Next.js configuration
└── package.json         # Frontend dependencies
```

## 🔧 Configuration

### Netlify Configuration (`netlify.toml`)
- Static site generation
- Redirects for SPA routing
- Security headers
- Cache optimization

### Render Configuration
- Automatic deployments
- Environment variable management
- Health checks
- Zero-downtime deployments

## 📊 API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs with filtering
- `GET /api/jobs/:id` - Get job details
- `GET /api/jobs/featured/list` - Get featured jobs
- `GET /api/jobs/stats/overview` - Get job statistics

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get company details
- `GET /api/companies/:id/jobs` - Get company jobs

### Applications
- `POST /api/applications` - Apply for a job
- `GET /api/applications` - Get user applications
- `GET /api/applications/:id` - Get application details

## 🚀 Deployment Guide

### Step 1: Prepare Your Repository
1. Push your code to GitHub
2. Ensure all dependencies are listed in package.json
3. Test locally to make sure everything works

### Step 2: Deploy Backend to Render
1. Go to [Render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables
6. Deploy

### Step 3: Deploy Frontend to Netlify
1. Go to [Netlify.com](https://netlify.com)
2. Create a new site from Git
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `out`
5. Add environment variables
6. Deploy

### Step 4: Update URLs
1. Update `NEXT_PUBLIC_API_URL` in Netlify environment variables
2. Update `FRONTEND_URL` in Render environment variables
3. Redeploy both services

## 🔒 Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin protection
- **Rate Limiting**: API rate limiting
- **Input Validation**: Request validation
- **JWT Authentication**: Secure authentication

## 📱 Mobile Responsive

The application is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:
1. Check the documentation
2. Search existing GitHub issues
3. Create a new issue with detailed information

## 🌟 Features Coming Soon

- Real-time chat between recruiters and candidates
- Video interview scheduling
- AI-powered resume analysis
- Salary insights and trends
- Mobile app (React Native)

---

Built with ❤️ by the Jobifies team
