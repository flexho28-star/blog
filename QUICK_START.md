# Quick Start Guide - Blog Platform

## ⚡ Get Running in 5 Minutes

### Prerequisites
- Node.js v16+ (https://nodejs.org/)
- MongoDB Atlas account (free at https://mongodb.com/cloud/atlas)
- Code editor (VS Code recommended)

---

## 🔧 Step 1: Setup MongoDB Atlas (2 minutes)

1. **Create Account:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up with email or Google

2. **Create Cluster:**
   - Choose M0 (Free tier)
   - Select AWS, default region
   - Wait 5-10 minutes

3. **Create Database User:**
   - Go to Database Access
   - Add user: `bloguser` / `password123`
   - Save credentials!

4. **Allow Network Access:**
   - Network Access → Add IP Address → 0.0.0.0/0
   - Click Confirm

5. **Get Connection String:**
   - Cluster → Connect → Drivers
   - Copy string, replace `<password>` and database name with `blog-platform`
   - Example: `mongodb+srv://bloguser:password123@cluster0.mongodb.net/blog-platform?retryWrites=true&w=majority`

---

## 🚀 Step 2: Setup & Run Backend

```bash
# Navigate to server folder
cd blog/server

# Install dependencies
npm install

# Edit .env file - add your MongoDB URI
# Replace: mongodb+srv://user:pass@cluster0...

# Start backend server
npm run dev

# Should see: "MongoDB connected successfully"
# Server running on port 5000 ✓
```

---

## 💻 Step 3: Setup & Run Frontend (New Terminal)

```bash
# Navigate to client folder
cd blog/client

# Install dependencies
npm install

# Start frontend
npm run dev

# Should see: "VITE v4.2.0 ready in 123 ms"
# Localhost: http://localhost:5173/ ✓
```

---

## ✨ Step 4: Test Everything

### Open Browser
```
http://localhost:5173
```

### Test Flow
1. ✅ **Register:** Create account (john@example.com / password123)
2. ✅ **Login:** Login with your credentials
3. ✅ **Create Post:** Click "Write Post" → Add title & content → Publish
4. ✅ **View Post:** Post appears on home page
5. ✅ **Comment:** Click "Read More" → Add comment
6. ✅ **Like:** Click ❤️ to like post
7. ✅ **Edit:** Click Edit → Update content
8. ✅ **Search:** Try searching for posts
9. ✅ **Pagination:** Navigate between pages
10. ✅ **Logout:** Click Logout

---

## 📁 File Structure

```
blog/
├── server/
│   ├── src/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│   ├── package.json
│   ├── .env (edit this!)
│   └── .env.example
│
└── client/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── context/
    │   ├── api/
    │   └── App.jsx
    ├── index.html
    ├── package.json
    ├── .env (edit this!)
    └── public/_redirects
```

---

## 🔑 Environment Files Explained

### Backend (.env)
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=random_secret_key
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## ⚠️ If Something Goes Wrong

### ❌ "Cannot connect to MongoDB"
```bash
# Solution:
# 1. Check MONGO_URI in server/.env
# 2. Verify username and password
# 3. Check IP whitelist in MongoDB Atlas
# 4. Ensure database name is "blog-platform"
```

### ❌ "CORS Error"
```bash
# Solution:
# Make sure CORS_ORIGIN in server/.env is:
CORS_ORIGIN=http://localhost:5173
# (exact match with frontend URL)
```

### ❌ "Cannot find module"
```bash
# Solution:
cd server
npm install

cd ../client
npm install
```

### ❌ "Port already in use"
```bash
# Backend (change PORT in .env to 5001)
PORT=5001

# Frontend (Vite usually picks next port automatically)
```

### ❌ "Posts not saving"
```bash
# Solution:
# 1. Check MongoDB connection
# 2. Login to app first
# 3. Check browser console (F12) for errors
# 4. Check backend logs
```

---

## 📚 API Endpoints (For Testing)

Use Postman or Thunder Client to test:

### Register User
```
POST http://localhost:5000/api/auth/register
Body: {
  "username": "john",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
Response: { "token": "jwt_token_here", "user": {...} }
```

### Create Post (Add Authorization header)
```
POST http://localhost:5000/api/posts
Headers: Authorization: Bearer {token}
Body: {
  "title": "My First Post",
  "content": "This is amazing!"
}
```

### Get All Posts
```
GET http://localhost:5000/api/posts?page=1&limit=10&search=""
```

### Get Post with Comments
```
GET http://localhost:5000/api/posts/{post_id}
```

---

## 🎨 Customize the App

### Change Colors
Edit `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#3b82f6',  // Change this to #FF6B6B or any color
  dark: '#1f2937',
}
```

### Change Site Name
Edit `client/src/components/Navbar.jsx`:
```javascript
📝 Blog Platform  // Change to your name
```

### Change Styling
Edit `client/src/index.css`:
- Colors
- Fonts
- Spacing

---

## 🚀 Next Steps

### Ready to Deploy?
See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

### Want to Add Features?
- Dark mode toggle
- User profiles
- Image uploads
- Tags/Categories
- Read time estimate
- Related posts

---

## 📞 Troubleshooting

1. **Check Terminal Output:** Look for error messages
2. **Browser Console:** Open DevTools (F12) → Console tab
3. **Network Tab:** Check API calls in DevTools
4. **Backend Logs:** Check terminal running `npm run dev`
5. **MongoDB Logs:** Check MongoDB Atlas dashboard

---

## ✅ Success Indicators

- ✓ Backend server running on port 5000
- ✓ Frontend running on http://localhost:5173
- ✓ Can register new account
- ✓ Can login with credentials
- ✓ Can create blog posts
- ✓ Can add comments
- ✓ Can edit/delete own posts
- ✓ No red errors in console

---

## 🎓 Code Structure

### Backend Flow
```
Request → Routes → Middleware (Auth) → Controllers → Models → Database
         ↓
      Response
```

### Frontend Flow
```
User Action → Component → API Call → Backend → Response → Update State → Re-render
```

---

## 🔐 Security Features

✓ Passwords hashed with bcryptjs
✓ JWT authentication
✓ Protected routes
✓ CORS enabled
✓ Environment variables for secrets
✓ Input validation

---

**Happy Blogging! 🎉**

For questions, check README.md or DEPLOYMENT_GUIDE.md
