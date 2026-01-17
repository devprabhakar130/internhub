# InternHub - Full-Stack Internship Platform

A production-ready, scalable full-stack web application for managing internship listings and applications. Built with React, Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication & Authorization**
  - User signup & login
  - Admin login with role-based access control
  - JWT-based authentication
  - Password hashing with bcrypt

- **Internship Management**
  - Browse all available internships
  - Company logos display
  - Job details (Role, Type, Stipend, Career Page URL)
  - Apply functionality with confirmation popup

- **User Dashboard**
  - View all applications
  - Track application status (Pending/Approved/Rejected)
  - See remaining internships not yet applied

- **Admin Dashboard**
  - Add new internships
  - Delete internships
  - View all internships and applications
  - Update application status

## 🛠 Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS
- Axios for API calls
- React Router for navigation

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT Authentication
- bcrypt for password hashing

## 📁 Project Structure

```
internhub/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Internship.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── internshipRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── errorHandler.js
│   ├── scripts/
│   │   └── seed.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ApplyModal.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🗄 Database Schema

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: 'USER' | 'ADMIN', default: 'USER'),
  timestamps: true
}
```

### Internship Schema
```javascript
{
  jobId: String (required, unique),
  companyName: String (required),
  role: String (required),
  jobType: String (enum: 'Remote' | 'Onsite' | 'Hybrid'),
  stipend: String (required),
  careerPageUrl: String (required, validated URL),
  logoUrl: String (optional),
  timestamps: true
}
```

### Application Schema
```javascript
{
  userId: ObjectId (ref: User, required),
  internshipId: ObjectId (ref: Internship, required),
  status: String (enum: 'Pending' | 'Approved' | 'Rejected', default: 'Pending'),
  appliedAt: Date (default: Date.now),
  timestamps: true,
  unique index: { userId, internshipId }
}
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin-login` - Admin login

### Internships
- `GET /api/internships` - Get all internships
- `GET /api/internships/:id` - Get single internship

### Applications
- `POST /api/applications` - Create application (Protected)
- `GET /api/applications/user` - Get user's applications (Protected)
- `GET /api/applications/remaining` - Get remaining internships (Protected)

### Admin
- `POST /api/admin/internships` - Add internship (Admin)
- `DELETE /api/admin/internships/:id` - Delete internship (Admin)
- `GET /api/admin/internships` - Get all internships (Admin)
- `GET /api/admin/applications` - Get all applications (Admin)
- `PUT /api/admin/applications/:id/status` - Update status (Admin)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas connection string)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd internhub
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**

   Create `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

   Create `frontend/.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Seed the database**
   ```bash
   cd backend
   npm run seed
   ```
   This will populate the database with 40 real company internships.

6. **Start the development servers**

   Backend (Terminal 1):
   ```bash
   cd backend
   npm run dev
   ```

   Frontend (Terminal 2):
   ```bash
   cd frontend
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 🔐 Creating an Admin User

To create an admin user, you'll need to use MongoDB directly or create it through the API after modifying the user role:

1. Sign up as a regular user
2. Use MongoDB Compass or mongo shell to update the user:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "ADMIN" } }
   )
   ```

Alternatively, create an admin user script in `backend/scripts/createAdmin.js`:

```javascript
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@internhub.com',
    password: 'admin123456',
    role: 'ADMIN'
  });
  
  console.log('Admin created:', admin.email);
  process.exit(0);
};

createAdmin();
```

## 🌐 Deployment

### Backend (Render/Railway)

1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `FRONTEND_URL`
4. Deploy

### Frontend (Vercel/Netlify)

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Set environment variable: `VITE_API_URL` (your backend URL)

### Environment Variables for Production

**Backend:**
- `MONGODB_URI` - MongoDB Atlas connection string
- `JWT_SECRET` - Strong secret key
- `FRONTEND_URL` - Your frontend URL (for CORS)
- `NODE_ENV` - `production`

**Frontend:**
- `VITE_API_URL` - Your backend API URL

## ✨ Features Overview

### User Features
- Browse internships with company logos
- Apply to internships with confirmation
- Track application status
- View remaining opportunities

### Admin Features
- Full CRUD operations on internships
- View all applications
- Update application status
- Manage company listings

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Protected routes (frontend & backend)
- Input validation
- CORS configuration
- Environment variable security

## 📝 Best Practices Implemented

- Clean code architecture
- Separation of concerns
- Reusable components
- Error handling
- Input validation
- Consistent UI/UX
- Responsive design
- API error handling
- Token-based authentication

## 🐛 Troubleshooting

1. **MongoDB Connection Error**
   - Check `MONGODB_URI` in `.env`
   - Ensure MongoDB is running (if local)
   - Verify network access (if Atlas)

2. **CORS Error**
   - Update `FRONTEND_URL` in backend `.env`
   - Check CORS middleware configuration

3. **Token Expired**
   - Login again to get a new token
   - Check `JWT_EXPIRE` in backend `.env`

## 📄 License

This project is created for educational and interview purposes.

## 👨‍💻 Author

Built as a production-ready, interview-ready full-stack application.

---

**Note:** This is a complete, production-ready application with real data, proper authentication, and scalable architecture. Perfect for showcasing full-stack development skills.
