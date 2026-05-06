# JobSphere - Backend API

Built with Node.js, Express.js, MongoDB (MERN Stack)

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Required variables:
- `MONGO_URI` — Your MongoDB Atlas connection string
- `JWT_SECRET` — Any random secret string
- `CLIENT_URL` — Your frontend URL (http://localhost:3000 for dev)

### 3. Run the Server
```bash
# Development
npm run dev

# Production
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### Auth
- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login
- `GET /api/auth/me` — Get current user (protected)
- `PUT /api/auth/profile` — Update profile (protected)
- `PUT /api/auth/change-password` — Change password (protected)

### Jobs
- `GET /api/jobs` — Get all jobs (with filters)
- `GET /api/jobs/featured` — Get featured jobs
- `GET /api/jobs/:id` — Get single job
- `POST /api/jobs` — Create job (employer only)
- `PUT /api/jobs/:id` — Update job (employer only)
- `DELETE /api/jobs/:id` — Delete job (employer only)
- `GET /api/jobs/employer/my-jobs` — Get employer's jobs

### Applications
- `POST /api/applications/apply/:jobId` — Apply for job (jobseeker)
- `GET /api/applications/my-applications` — My applications (jobseeker)
- `GET /api/applications/employer` — All employer applications
- `GET /api/applications/job/:jobId` — Job applicants (employer)
- `PUT /api/applications/:id/status` — Update status (employer)
- `PUT /api/applications/:id/withdraw` — Withdraw application (jobseeker)

### Users
- `POST /api/users/save-job/:jobId` — Save/unsave job
- `GET /api/users/saved-jobs` — Get saved jobs
- `GET /api/users/profile/:id` — Get public profile

### Contact
- `POST /api/contact` — Submit contact message

### Admin (admin only)
- `GET /api/admin/stats` — Dashboard stats
- `GET /api/admin/users` — All users
- `PUT /api/admin/users/:id/toggle` — Ban/activate user
- `GET /api/admin/jobs` — All jobs
- `PUT /api/admin/jobs/:id/feature` — Feature/unfeature job
- `GET /api/admin/contacts` — All contact messages

## Deployment (Render)
1. Push backend to a separate GitHub repo
2. Create new Web Service on Render
3. Connect your repo
4. Add all environment variables
5. Build Command: `npm install`
6. Start Command: `npm start`
