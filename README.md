# 🎬 MoodFlix – AI-Powered Mood-Based Movie Recommendation System

A full-stack web application that recommends movies based on your current and desired mood, using AI emotion detection and public movie APIs.

## 🚀 Tech Stack

### Frontend
- **React** with **Vite** - Modern React framework
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** with **Mongoose** - Database and ODM
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

### AI/ML
- **TensorFlow.js** or **face-api.js** - Mood detection (optional)

### APIs
- **TMDb API** - Movie database
- **JustWatch API** - Streaming availability

## 📁 Project Structure

```
moodflix/
├── backend/                 # Backend server
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── utils/          # Utility functions
│   │   └── server.js       # Entry point
│   ├── .env.example        # Environment variables template
│   └── package.json
│
├── frontend/               # Frontend application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── utils/           # Utility functions
│   │   ├── styles/         # Global styles
│   │   └── main.jsx        # Entry point
│   ├── .env.example        # Environment variables template
│   └── package.json
│
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/moodflix
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRE=7d
TMDB_API_KEY=your-tmdb-api-key
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

The Google Analytics measurement ID is optional. When configured, MoodFlix sends one page-view event for each in-app route and fixed interaction events after successful recommendation, watchlist, rating, and watched-status actions. Query parameters, moods, movie IDs, and account identifiers are not sent. Tracking is disabled when the browser's Do Not Track setting is enabled, and Google Signals/ad personalization are disabled. Add an appropriate privacy notice and obtain any consent required for your users and jurisdiction.

GA4's active-user and event-user metrics use pseudonymous browser/device identifiers; they do not prove that each identifier represents a different person. See [ANALYTICS_EVIDENCE_GUIDE.md](./ANALYTICS_EVIDENCE_GUIDE.md) for reporting steps and an accurate walkthrough outline. Actual user counts and recording evidence must come from real production usage.

5. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📋 Features

- ✅ User Authentication (Signup/Login with JWT)
- ✅ Mood Selection Interface
- ✅ Mood-Based Movie Recommendations
- ✅ Watchlist Management
- ✅ Movie Rating System
- ✅ Admin Dashboard
- ✅ Dark/Light Mode
- ✅ Responsive Design
- ✅ AI Mood Detection (Optional)

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Movies
- `GET /api/movies/recommend` - Get mood-based recommendations
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/search` - Search movies

### Watchlist
- `GET /api/watchlist` - Get user watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:id` - Remove from watchlist

### Ratings
- `POST /api/ratings` - Rate a movie
- `GET /api/ratings/:movieId` - Get movie rating

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/movies` - Manage movies
- `GET /api/admin/feedback` - View feedback

## 🚢 Deployment

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables
4. Deploy

### Frontend (Netlify/Vercel)
1. Build the project: `npm run build`
2. Connect repository to Netlify/Vercel
3. Set environment variables
4. Deploy

## 📝 Development Timeline

- **Week 1**: Setup, Authentication, Mood Selection
- **Week 2**: Movie Recommendations, Watchlist, Ratings
- **Week 3**: AI Detection, Admin Dashboard, Polish, Deployment

## 🤝 Contributing

This is a capstone project. For questions or issues, please contact the project team.

## 📄 License

This project is for educational purposes.
### 2.6 – GET API
- Implemented GET endpoints using Express.
- Retrieved application data from the backend.
- Tested endpoints using Bruno.
### 2.7 – POST API
- Implemented POST endpoints using Express.
- Handled incoming request payloads.
- Validated and stored submitted data.
- Tested API requests using Bruno.
### 2.8 – PUT API
- Implemented PUT endpoints for updating records.
- Used route parameters to identify entities.
- Updated database records using request payloads.
- Tested update operations using Bruno.
### 2.9 – Backend Deployment
- Deployed the Express backend server.
- Configured production environment variables.
- Connected the deployed server to the database.
- Verified API availability using the public URL.

Backend URL: YOUR_BACKEND_URL
### 2.10 – Database Schema
- Created MongoDB schemas using Mongoose.
- Defined entity fields and their data types.
- Added validation rules and schema constraints.
### 2.11 – Database Read and Write
- Connected the application to MongoDB.
- Implemented database write operations.
- Implemented database read operations.
- Verified data persistence and retrieval.
### 2.12 – Database Relationships
- Implemented relationships between database entities.
- Used Mongoose references to connect related records.
- Retrieved related data using population where required.
### 2.13 – React Application Setup
- Initialized the frontend using React and Vite.
- Configured frontend dependencies and scripts.
- Established the application entry point.
### 2.14 – Frontend Deployment
- Built the React application for production.
- Deployed the frontend application.
- Configured the production backend API URL.
- Verified the deployed application.

Frontend URL: YOUR_FRONTEND_URL
### 2.15 – React Components
- Created reusable React components.
- Implemented component-based UI architecture.
- Used props and component composition.
- Integrated components into application pages.
### 2.16 – UI Design and Final State
- Implemented the application's final UI design.
- Matched layouts, typography and visual styling.
- Improved responsive behavior.
- Verified the final application state.
### 2.17 – File Upload
- Implemented file upload functionality.
- Integrated frontend file selection.
- Handled file uploads through the backend.
- Implemented upload validation and error handling.
### 2.18 – Username and Password Authentication
- Implemented user registration and login.
- Added password hashing.
- Implemented credential verification.
- Added authentication error handling.
### 2.19 – Google Authentication
- Integrated Google third-party authentication.
- Configured OAuth credentials.
- Implemented Google authentication flow.
- Handled authenticated user information.
### 2.20 – Frontend Update and Delete
- Implemented entity editing functionality.
- Connected frontend update operations to the backend.
- Implemented entity deletion.
- Updated the UI after CRUD operations.
### 2.21 – Bruno API Templates
- Updated Bruno API request collections.
- Organized API requests by functionality.
- Added request headers and sample payloads.
- Verified API endpoints using Bruno.
### 2.22 – JWT Authentication
- Implemented JSON Web Token generation.
- Configured token expiration.
- Added JWT verification middleware.
- Protected authenticated API routes.
- Implemented token-based authorization.
