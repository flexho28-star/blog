# Deployment Guide - Blog Platform

## 🚀 Complete Deployment Guide

This guide covers deploying the Blog Platform to production using:
- **Frontend:** Netlify (React + Vite)
- **Backend:** Render (Node.js + Express)
- **Database:** MongoDB Atlas (Free tier)

---

## Part 1: MongoDB Atlas Setup (Database)

### 1. Create MongoDB Account
- Visit: https://www.mongodb.com/cloud/atlas
- Sign up (free account)
- Create organization and project

### 2. Create a Cluster
1. Click "Create" → Select "M0" (free tier)
2. Choose cloud provider: AWS (recommended)
3. Region: Pick closest to your users
4. Wait 5-10 minutes for cluster creation

### 3. Create Database User
1. Go to **Database Access**
2. Click "Add New Database User"
3. Authentication Method: **Password**
4. Create username and strong password
5. Database User Privileges: **Read and write to any database**
6. Click "Create User"
7. **Save the username and password somewhere safe!**

### 4. Configure Network Access
1. Go to **Network Access**
2. Click "Add IP Address"
3. For development: Click "Allow access from anywhere" (0.0.0.0/0)
4. For production: Use your server IP instead
5. Click "Confirm"

### 5. Get Connection String
1. Click "Connect" on your cluster
2. Select "Drivers" → "Node.js"
3. Copy the connection string
4. Replace `<password>` and `<username>` with actual values
5. Replace `myFirstDatabase` with `blog-platform`

Example:
```
mongodb+srv://bloguser:SecurePass123@cluster0.mongodb.net/blog-platform?retryWrites=true&w=majority
```

---

## Part 2: Backend Deployment (Render)

### 1. Prepare Backend Code
```bash
cd server

# Verify package.json has these scripts:
# "scripts": {
#   "start": "node src/server.js",
#   "dev": "nodemon src/server.js"
# }
```

### 2. Create Render Account
- Visit: https://render.com
- Sign up (free account)
- Connect GitHub account

### 3. Deploy to Render
1. Click **New +** → **Web Service**
2. Select your GitHub repository
3. Fill in settings:
   - **Name:** `blog-platform-api` (or your choice)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node src/server.js`
   - **Plan:** Free tier is fine

4. Click **Create Web Service**
5. Wait 2-3 minutes for deployment
6. Copy your service URL (e.g., `https://blog-platform-api.onrender.com`)

### 4. Add Environment Variables (Render)
1. Go to your service → **Environment**
2. Add these variables:

```
MONGO_URI=mongodb+srv://your_username:your_password@cluster0.mongodb.net/blog-platform?retryWrites=true&w=majority

JWT_SECRET=use_a_very_long_random_string_for_production_at_least_32_characters

NODE_ENV=production

CORS_ORIGIN=https://your-netlify-site.netlify.app

PORT=5000
```

3. Click **Deploy** (auto-deploy on git push)

### 5. Test Backend
- Visit: `https://your-service.onrender.com/api/health`
- Should see: `{"success": true, "message": "Server is running"}`

---

## Part 3: Frontend Deployment (Netlify)

### 1. Build Frontend
```bash
cd client
npm run build
# Creates dist/ folder with optimized build
```

### 2. Create Netlify Account
- Visit: https://app.netlify.com
- Sign up (free account)
- Connect GitHub account

### 3. Deploy to Netlify

#### Option A: Git Integration (Recommended)
1. Click **New site from Git**
2. Select GitHub
3. Choose your blog repository
4. Fill in settings:
   - **Base directory:** `client`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**
6. Wait 1-2 minutes for deployment
7. Copy your site URL (e.g., `https://my-blog.netlify.app`)

#### Option B: Drag & Drop
1. Go to https://app.netlify.com/drop
2. Drag and drop `client/dist` folder
3. Site deployed instantly
4. Copy URL

### 4. Add Environment Variables (Netlify)
1. Go to your site → **Site settings** → **Build & deploy** → **Environment**
2. Click **Add environment variables** → **Add a variable**
3. Add:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://your-backend-url.onrender.com/api`
4. Click **Save**
5. Go to **Deploys** and click **Trigger deploy** to redeploy

### 5. Fix React Routing (Important!)
Netlify needs to know to serve index.html for all routes:

1. Verify `public/_redirects` exists with content:
```
/* /index.html 200
```

2. If file is missing, create it in `client/public/_redirects`

3. Redeploy site

### 6. Test Frontend
- Visit: `https://your-site.netlify.app`
- Click around, register, create post
- Everything should work!

---

## Part 4: Final Testing Checklist

### Backend (Render)
- [ ] Service is running (check logs)
- [ ] `/api/health` returns success
- [ ] Database is connected (create user via frontend)

### Frontend (Netlify)
- [ ] Site loads without errors
- [ ] Register new user
- [ ] Login with credentials
- [ ] Create new blog post
- [ ] Post appears on home page
- [ ] Add comment to post
- [ ] Search functionality works
- [ ] Pagination works
- [ ] Like posts
- [ ] Edit own post
- [ ] Delete own post
- [ ] Logout

### Cross-site Testing
- [ ] Open frontend URL
- [ ] All API calls work correctly
- [ ] No CORS errors in console
- [ ] JWT token persists after page refresh

---

## Part 5: Common Deployment Issues

### Issue: "MongoDB connection failed"
**Check:**
- Connection string is correct
- Username/password are correct (no special chars need escaping)
- IP whitelist includes Render IP
- Database name is `blog-platform`

**Fix:**
```bash
# Test connection locally first
mongodb+srv://username:password@cluster.mongodb.net/blog-platform?retryWrites=true&w=majority
```

### Issue: "CORS error in browser console"
**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Causes:**
- CORS_ORIGIN env var doesn't match frontend URL
- Frontend URL has trailing slash, backend doesn't

**Fix:**
```
Backend CORS_ORIGIN: https://my-site.netlify.app
Frontend API URL: https://my-backend.onrender.com/api
(No trailing slashes)
```

### Issue: "404 on page refresh in Netlify"
**Cause:** React Router paths don't exist on server

**Fix:**
1. Create `_redirects` file in `client/public/`:
```
/* /index.html 200
```

2. Redeploy

### Issue: "Routes not working after Netlify deploy"
**Check:**
- `_redirects` file exists
- `_redirects` is in `public/` folder, not `src/`
- Redeploy after adding file

### Issue: "Slow backend response"
- Render free tier sleeps after 15 minutes
- First request after sleep takes 30 seconds
- This is expected, upgrade to paid for always-on

### Issue: "Build fails on Netlify"
**Check:**
```
npm run build
# Run locally to see error
```

**Common causes:**
- Missing dependencies: `npm install`
- Syntax errors: Fix and git push
- Env variables not set: Add to Netlify

---

## Part 6: Production Checklist

Before going live:

- [ ] JWT_SECRET is strong (random, 32+ characters)
- [ ] MongoDB password is strong
- [ ] Environment variables are set correctly
- [ ] CORS_ORIGIN matches frontend URL exactly
- [ ] _redirects file is in public folder
- [ ] All tests pass locally
- [ ] No console errors in browser DevTools
- [ ] No console errors in Render logs
- [ ] Database backups are configured
- [ ] Error handling works correctly
- [ ] Input validation works
- [ ] Users can't edit/delete others' posts

---

## Part 7: Post-Deployment Maintenance

### Monitor Backend (Render)
1. Go to your service
2. Check **Metrics** for CPU, memory, requests
3. View **Logs** for errors
4. Set up error notifications

### Monitor Database (MongoDB)
1. Go to MongoDB Atlas
2. Check **Metrics** → **Operations**
3. Monitor storage usage
4. Set up billing alerts

### Monitor Frontend (Netlify)
1. Go to your site
2. Check **Analytics**
3. Monitor page performance
4. Check **Deploys** for build failures

### Regular Backups
- MongoDB Atlas: Set up automatic backups (Ops Manager)
- Frontend: Git repository is your backup
- Backend: Git repository is your backup

---

## Part 8: Scaling Tips

### If Backend is Slow:
1. Upgrade Render to paid plan (always-on)
2. Enable database caching
3. Optimize queries
4. Add database indexes

### If Database is Large:
1. Implement data archiving
2. Add pagination limits
3. Create database indexes
4. Monitor slow queries

### If Frontend Needs Updates:
1. Make changes in Git
2. Netlify auto-deploys
3. No manual steps needed

---

## Part 9: Useful URLs

After deployment, keep these URLs handy:

```
Frontend: https://your-site.netlify.app
Backend API: https://your-api.onrender.com/api
MongoDB: https://cloud.mongodb.com (dashboard)
Netlify Dashboard: https://app.netlify.com
Render Dashboard: https://dashboard.render.com
GitHub: https://github.com/your-username/repo
```

---

## Part 10: Troubleshooting Workflow

If something doesn't work:

1. **Check logs:**
   - Netlify: Deploys → Select deploy → Logs
   - Render: Logs (bottom of screen)
   - Browser: Open DevTools (F12) → Console

2. **Test locally:**
   ```bash
   npm run dev  # Frontend
   npm run dev  # Backend (different terminal)
   ```

3. **Check environment variables:**
   - Frontend: `.env` file
   - Backend: Render environment variables
   - Database: MongoDB Atlas settings

4. **Verify API connection:**
   - Frontend to Backend: Check `VITE_API_URL`
   - Backend to Database: Check `MONGO_URI`

5. **Clear cache and rebuild:**
   ```bash
   # Netlify: Go to Deploys → Trigger deploy
   # Render: Git push or manual redeploy
   ```

---

## 🎉 Success!

Your blog platform is now live! Share the URL with others and start blogging!

---

**Need help?** Check the main README.md for more details.
