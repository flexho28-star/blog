# Blog Platform - Complete Documentation

## 📁 Project Structure

```
blog/
├── server/                    # Backend (Node.js + Express)
│   ├── src/
│   │   ├── models/           # MongoDB schemas
│   │   │   ├── User.js
│   │   │   ├── Post.js
│   │   │   └── Comment.js
│   │   ├── controllers/      # Business logic
│   │   │   ├── authController.js
│   │   │   ├── postController.js
│   │   │   └── commentController.js
│   │   ├── routes/           # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── postRoutes.js
│   │   │   └── commentRoutes.js
│   │   ├── middleware/       # Auth middleware
│   │   │   └── auth.js
│   │   └── server.js         # Main server file
│   ├── .env                  # Environment variables (create this)
│   ├── .env.example          # Example env file
│   ├── package.json
│   └── .gitignore
│
└── client/                    # Frontend (React + Vite)
    ├── src/
    │   ├── pages/            # Page components
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── CreatePost.jsx
    │   │   ├── EditPost.jsx
    │   │   └── BlogDetail.jsx
    │   ├── components/       # Reusable components
    │   │   ├── Navbar.jsx
    │   │   ├── BlogCard.jsx
    │   │   ├── CommentSection.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/          # React context (Auth)
    │   │   └── AuthContext.jsx
    │   ├── api/              # API client
    │   │   └── apiClient.js
    │   ├── App.jsx           # Main app component
    │   ├── main.jsx          # Entry point
    │   └── index.css         # Global styles
    ├── public/
    │   └── _redirects        # Netlify routing
    ├── .env                  # Environment variables (create this)
    ├── .env.example          # Example env file
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── .gitignore
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account (free tier available)
- Git

### 1. Clone/Setup Project
```bash
cd blog
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/blog-platform
# JWT_SECRET=your_super_secret_key
# PORT=5000

# Start development server
npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend Setup (in new terminal)

```bash
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Make sure VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
# Frontend runs on http://localhost:5173
```

### 4. Access the Application
- Open http://localhost:5173 in your browser
- Register a new account
- Create, edit, and share blog posts!

---

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Blog Posts
- `GET /api/posts` - Get all posts (with pagination & search)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected, author only)
- `DELETE /api/posts/:id` - Delete post (protected, author only)
- `POST /api/posts/:id/like` - Toggle like on post (protected)

### Comments
- `POST /api/comments` - Add comment (protected)
- `GET /api/comments/post/:postId` - Get comments for post
- `DELETE /api/comments/:id` - Delete comment (protected, author only)

---

## 🔐 Environment Variables

### Backend (.env)
```env
# MongoDB Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-platform?retryWrites=true&w=majority

# Server Port
PORT=5000

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Node Environment
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
# API URL
VITE_API_URL=http://localhost:5000/api
```

---

## 🌍 MongoDB Atlas Setup (Database)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free tier
3. Create a new cluster

### Step 2: Configure Network Access
1. Go to Network Access
2. Add IP Address (0.0.0.0/0 for development, specific IP for production)

### Step 3: Create Database User
1. Go to Database Access
2. Create database user with strong password
3. Copy the connection string

### Step 4: Get Connection URI
- Connection string format:
```
mongodb+srv://username:password@cluster.mongodb.net/blog-platform?retryWrites=true&w=majority
```

---

## 🛠️ Common Issues & Fixes

### Issue 1: "MongoDB connection error"
**Solution:**
- Check connection string in .env
- Verify IP is whitelisted in MongoDB Atlas
- Ensure database user has correct permissions
- Check internet connection

### Issue 2: CORS Error
**Error:** `Access to XMLHttpRequest blocked by CORS policy`
**Solution:**
- Backend needs CORS enabled (already in server.js)
- Check CORS_ORIGIN in backend .env
- Make sure frontend URL matches backend CORS_ORIGIN

### Issue 3: 404 on Frontend Routes after Netlify Deploy
**Solution:**
- Ensure `_redirects` file exists in `public/` folder
- Content should be: `/* /index.html 200`
- This tells Netlify to serve index.html for all routes

### Issue 4: JWT Token Expired
**Solution:**
- Clear localStorage (browser DevTools)
- Login again
- In production, adjust JWT_EXPIRE in backend .env

### Issue 5: Cannot Edit/Delete Other's Posts
**Expected Behavior:** ✓ By design! Users can only edit/delete their own posts

### Issue 6: "Cannot find module 'nodemon'"
**Solution:**
```bash
npm install -g nodemon
# or
npx nodemon src/server.js
```

---

## 🚀 Deployment Guide

### Frontend Deployment (Netlify)

#### Step 1: Build Production Version
```bash
cd client
npm run build
# Creates dist/ folder
```

#### Step 2: Deploy to Netlify
**Option A: Via Git (Recommended)**
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set Build command: `npm run build`
4. Set Publish directory: `dist`
5. Set environment variable:
   - Key: `VITE_API_URL`
   - Value: `https://your-backend-url.com/api` (from Render)

**Option B: Drag & Drop**
1. Go to https://app.netlify.com
2. Drag and drop the `client/dist` folder
3. Set environment variables in Site settings

#### Step 3: Configure Environment Variables
1. Go to Site settings → Build & deploy → Environment
2. Add `VITE_API_URL` with your backend URL from Render

#### Step 4: Fix Routing Issue
1. Create `public/_redirects` file (already done in this project)
2. Content: `/* /index.html 200`
3. Redeploy

---

### Backend Deployment (Render)

#### Step 1: Prepare for Deployment
```bash
cd server
# Ensure package.json has "start" script pointing to src/server.js
```

#### Step 2: Create Render Account
1. Go to https://render.com
2. Sign up and log in

#### Step 3: Deploy New Web Service
1. Click "New +" → Web Service
2. Connect GitHub repository
3. Configure:
   - **Name:** blog-platform-api
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node src/server.js`
   - **Free Plan:** Select (sufficient for learning)

#### Step 4: Set Environment Variables
In Render dashboard, go to "Environment":
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-platform
JWT_SECRET=your_super_secret_key_production
NODE_ENV=production
CORS_ORIGIN=https://your-netlify-site.netlify.app
PORT=5000
```

#### Step 5: Deploy
- Render auto-deploys on git push
- Check deployment logs for errors
- Your backend URL: `https://your-service.onrender.com/api`

---

## 📊 Database Schema

### User Model
```javascript
{
  username: String (unique, min: 3),
  email: String (unique, valid email),
  password: String (hashed with bcrypt, min: 6),
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  title: String (max: 200),
  content: String,
  author: ObjectId (ref: User),
  likes: [ObjectId] (ref: User),
  comments: [ObjectId] (ref: Comment),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  text: String,
  user: ObjectId (ref: User),
  post: ObjectId (ref: Post),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🎨 Features Implemented

### Core Features ✓
- [x] User Authentication (Register, Login, Logout)
- [x] JWT-based authentication
- [x] Password hashing (bcryptjs)
- [x] Protected routes
- [x] Blog CRUD (Create, Read, Update, Delete)
- [x] Comments system
- [x] Only authors can edit/delete their posts
- [x] Like system on posts
- [x] Pagination
- [x] Search functionality
- [x] Responsive UI (Tailwind CSS)

### Deployment Features ✓
- [x] Production-ready backend
- [x] Environment variables
- [x] CORS configuration
- [x] MongoDB Atlas integration
- [x] Netlify routing fix (_redirects)
- [x] Error handling & validation

### Bonus Features Included ✓
- [x] Like system for posts
- [x] Pagination on home page
- [x] Search blogs by title/content
- [x] Modern responsive UI
- [x] Smooth user experience

---

## 🔒 Security Best Practices

✓ Passwords hashed with bcryptjs
✓ JWT tokens with expiration
✓ Protected routes with auth middleware
✓ CORS enabled
✓ Input validation on backend
✓ Environment variables for sensitive data
✓ Error messages don't expose system details

---

## 📱 Testing Checklist

- [ ] Register new user
- [ ] Login with credentials
- [ ] Create blog post
- [ ] Edit own blog post
- [ ] Delete own blog post
- [ ] Can't edit/delete others' posts
- [ ] Add comment to post
- [ ] Delete own comment
- [ ] Search blogs
- [ ] Pagination works
- [ ] Like posts
- [ ] Logout
- [ ] Protected routes redirect to login
- [ ] Deployed frontend works
- [ ] Deployed backend works
- [ ] Frontend communicates with backend

---

## 📞 Support & Troubleshooting

### Check These Files if Something Breaks:
1. **Backend connection issues:** Check `server/src/server.js`
2. **API endpoint issues:** Check `server/src/routes/`
3. **Frontend page issues:** Check `client/src/pages/`
4. **Component issues:** Check `client/src/components/`
5. **Auth issues:** Check `server/src/middleware/auth.js` and `client/src/context/AuthContext.jsx`

### Run in Debug Mode:
```bash
# Backend
NODE_ENV=development npm run dev

# Frontend
npm run dev -- --open
```

---

## 🎓 Learning Resources

- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- JWT: https://jwt.io

---

## 📄 License

This project is open source and available under MIT License.

---

**Happy Blogging! 🚀**
