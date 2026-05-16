# Common Errors & Solutions

## 🔴 Error: "Cannot find module 'express'"

### Problem
```
Error: Cannot find module 'express'
  at Function.Module._load
```

### Solution
```bash
cd server
npm install
```

---

## 🔴 Error: "Cannot find module 'cors'"

### Problem
Same as above but for any package.

### Solution
```bash
# Install all dependencies
cd server
npm install

# Or install specific package
npm install cors
```

---

## 🔴 Error: "ECONNREFUSED: Connection refused 127.0.0.1:27017"

### Problem
Cannot connect to MongoDB. Connection refused.

### Solution
1. **Check MongoDB URI:**
   ```bash
   # Ensure MONGO_URI in .env looks like:
   MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/blog-platform
   ```

2. **Verify credentials:**
   - Username and password are correct
   - Special characters are NOT URL-encoded
   - Database name is correct

3. **Check network access:**
   - Go to MongoDB Atlas
   - Network Access → Check if IP is whitelisted
   - For development, allow 0.0.0.0/0

---

## 🔴 Error: "Access to XMLHttpRequest blocked by CORS policy"

### Problem
Frontend cannot call backend API due to CORS.

### Browser Console Error:
```
Access to XMLHttpRequest at 'http://localhost:5000/api/posts'
from origin 'http://localhost:5173' has been blocked by CORS policy
```

### Solution
1. **Check backend .env:**
   ```env
   CORS_ORIGIN=http://localhost:5173
   ```

2. **Must match exactly:**
   - Check for trailing slashes
   - Check for protocol (http vs https)
   - Check port number

3. **Restart backend:**
   ```bash
   # Stop backend (Ctrl+C)
   # Start again
   npm run dev
   ```

---

## 🔴 Error: "Cannot POST /api/posts" (404)

### Problem
Backend route doesn't exist.

### Solution
1. **Check route exists:**
   - Open `server/src/routes/postRoutes.js`
   - Verify `router.post('/')` exists

2. **Check route is imported:**
   - Open `server/src/server.js`
   - Check `app.use('/api/posts', postRoutes)`

3. **Restart backend:**
   ```bash
   npm run dev
   ```

---

## 🔴 Error: "Unexpected token < in JSON at position 0"

### Problem
API is returning HTML instead of JSON (usually error page).

### Cause
Backend crashed or endpoint doesn't exist.

### Solution
1. **Check backend logs:**
   - Look at terminal running `npm run dev`
   - Find error message

2. **Test endpoint directly:**
   ```bash
   curl http://localhost:5000/api/health
   # Should return: {"success":true,"message":"Server is running"}
   ```

3. **Check request body:**
   - Make sure you're sending JSON
   - Check Content-Type header is `application/json`

---

## 🔴 Error: "ValidationError: username: Path 'username' is required"

### Problem
Missing required field in request.

### Solution
When registering, send all required fields:
```javascript
{
  "username": "john",      // Required
  "email": "john@example.com",  // Required
  "password": "password123",    // Required
  "passwordConfirm": "password123"  // Required
}
```

---

## 🔴 Error: "Invalid credentials"

### Problem
Wrong email or password.

### Solution
1. **Check spelling:**
   - Verify email is correct
   - Verify password is exact match

2. **User exists?**
   - Try registering new account
   - Use clear password like "password123"

---

## 🔴 Error: "MongoDB connection error: ETIMEDOUT"

### Problem
Cannot reach MongoDB server. Network timeout.

### Solution
1. **Check internet connection:**
   - Make sure you're online
   - Try ping google.com

2. **Check MongoDB status:**
   - Go to MongoDB Atlas dashboard
   - Verify cluster is running (should say "RUNNING")

3. **Check network access:**
   - Network Access → Check if 0.0.0.0/0 is allowed
   - If not, click "Add IP Address" → "Allow access from anywhere"

4. **Check VPN:**
   - Disable VPN temporarily
   - Try connecting again

---

## 🔴 Error: "Port 5000 already in use"

### Problem
Another process is using port 5000.

### Solution 1: Change Port
```env
# In server/.env
PORT=5001  # or any free port
```

### Solution 2: Kill Process Using Port
**On Windows:**
```powershell
# Find process on port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with number)
taskkill /PID 12345 /F
```

**On Mac/Linux:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

---

## 🔴 Error: "ERR_HTTP_HEADERS_SENT"

### Problem
Cannot set headers after they're sent to client.

### Solution
In controller, make sure you return after sending response:

```javascript
// ❌ Wrong - continues after res.json()
const response = await postsAPI.getAll();
res.json(response);  // Missing return
// More code here...

// ✅ Correct - returns after res.json()
const response = await postsAPI.getAll();
return res.json(response);
```

---

## 🔴 Error: "Cannot set property 'authorization' of undefined"

### Problem
Request headers object is undefined.

### Solution
Make sure axios request config is correct:
```javascript
// ✅ Correct
config.headers = { ...config.headers };
config.headers.Authorization = `Bearer ${token}`;

// Or use axios.defaults
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
```

---

## 🔴 Error: "Not authorized to access this route"

### Problem
JWT token missing or invalid.

### Solution
1. **Check token in localStorage:**
   ```javascript
   console.log(localStorage.getItem('token'));
   // Should be long string starting with "eyJ..."
   ```

2. **Check token is being sent:**
   - Open browser DevTools
   - Go to Network tab
   - Click any API request
   - Check Headers → Authorization should start with "Bearer"

3. **Re-login:**
   - Clear localStorage:
     ```javascript
     localStorage.clear()
     ```
   - Login again
   - Try request again

---

## 🔴 Error: "404 on page refresh in Netlify"

### Problem
After deploying to Netlify, refreshing page shows 404.

### Solution
1. **Create `_redirects` file:**
   - Location: `client/public/_redirects`
   - Content:
     ```
     /* /index.html 200
     ```

2. **Redeploy:**
   ```bash
   git add .
   git commit -m "Add Netlify redirects"
   git push
   # Netlify auto-deploys
   ```

---

## 🔴 Error: "Cannot find module 'nodemon'"

### Problem
`nodemon` is not installed.

### Solution
```bash
# Install nodemon globally
npm install -g nodemon

# Or install locally in project
cd server
npm install --save-dev nodemon

# Then run with npx
npx nodemon src/server.js
```

---

## 🔴 Error: "React component not rendering"

### Problem
Page is blank or component doesn't show.

### Solutions
1. **Check console for errors:**
   - Press F12
   - Check Console tab for red errors

2. **Check component is exported:**
   ```javascript
   // Must have export
   export const BlogCard = () => { ... }
   ```

3. **Check import path:**
   ```javascript
   // Correct path
   import { BlogCard } from '../components/BlogCard'
   ```

4. **Check route is defined:**
   ```javascript
   // In App.jsx
   <Route path="/blog/:id" element={<BlogDetail />} />
   ```

---

## 🔴 Error: "Cannot read property 'author' of null"

### Problem
Post is null, trying to access its properties.

### Solution
Add null check:
```javascript
// ❌ Crashes if post is null
return <h1>{post.author.username}</h1>

// ✅ Safe
return post ? <h1>{post.author.username}</h1> : <div>Loading...</div>
```

---

## 🔴 Error: "Failed to load post"

### Problem
Blog detail page shows error.

### Solutions
1. **Check post ID is valid:**
   - URL should be: `/blog/507f1f77bcf86cd799439011`
   - ID should be MongoDB ObjectId

2. **Check post exists in database:**
   - Try accessing from home page
   - Try searching for it

3. **Check backend logs:**
   - Look at terminal running server
   - Find error message

---

## 🔴 Error: "This value is required" (Form Validation)

### Problem
Form won't submit, says field is required.

### Solution
Make sure all required fields are filled:
- Username (min 3 chars)
- Email (valid format)
- Password (min 6 chars, must match)

---

## 🔴 Error: "ENOTFOUND api.example.com"

### Problem
Cannot resolve backend URL (DNS error).

### Solution
1. **Check frontend .env:**
   ```env
   VITE_API_URL=http://localhost:5000/api  # For local dev
   # or
   VITE_API_URL=https://your-backend.onrender.com/api  # For production
   ```

2. **Restart frontend after changing .env:**
   ```bash
   # Stop (Ctrl+C)
   npm run dev
   ```

---

## 🔴 Error: "Unexpected end of JSON input"

### Problem
Response is empty or incomplete.

### Solution
1. **Check backend is running:**
   ```bash
   npm run dev
   # in server directory
   ```

2. **Check backend logs for errors**

3. **Restart both frontend and backend**

---

## ✅ Testing if Everything Works

Run these checks:

```bash
# 1. Backend health check
curl http://localhost:5000/api/health
# Should return: {"success":true,"message":"Server is running"}

# 2. Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123","passwordConfirm":"password123"}'

# 3. Get all posts
curl http://localhost:5000/api/posts
# Should return array of posts
```

---

## 📞 Debug Workflow

When something breaks:

1. **Check Console:**
   - Browser: F12 → Console
   - Backend: Terminal output

2. **Check Logs:**
   - Netlify: Deploys → Logs
   - Render: Logs panel

3. **Test API Directly:**
   - Use curl or Postman
   - Test each endpoint

4. **Verify Environment:**
   - .env files exist
   - Values are correct
   - No typos

5. **Restart Services:**
   - Stop backend (Ctrl+C)
   - Stop frontend (Ctrl+C)
   - Clear node_modules/package-lock.json if stuck
   - `npm install`
   - `npm run dev`

---

## 🎯 Prevention Tips

✓ Always check terminal for errors
✓ Use browser DevTools Network tab to inspect requests
✓ Keep .env files backed up
✓ Test after each code change
✓ Commit working code to git
✓ Read error messages carefully (they usually tell you what's wrong!)

---

**If stuck, check these in order:**
1. Browser console (F12)
2. Backend terminal output
3. Network tab in DevTools
4. Environment variables
5. MongoDB connection
6. CORS settings
