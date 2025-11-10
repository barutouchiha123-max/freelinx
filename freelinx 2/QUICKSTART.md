# 🚀 Freelinx Quick Start Guide

Get your Freelinx platform up and running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14+): `node --version`
- ✅ MongoDB installed or MongoDB Atlas account
- ✅ npm or yarn package manager

## Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 2. Setup Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/freelinx
JWT_SECRET=freelinx-secret-key-2024
```

**For MongoDB Atlas (Cloud):**
Replace `MONGODB_URI` with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/freelinx
```

### 3. Start MongoDB (if using local)

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
# or
mongod
```

### 4. Run the Application

**Option A: Run both server and client together**
```bash
npm run dev
```

**Option B: Run separately**
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🎯 Test the Application

### Create Your First Account

1. Go to http://localhost:3000
2. Click "Get Started" or "Register"
3. Fill in the registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Role: Freelancer
   - Skills: Select a few skills
4. Click "Create Account"

### Post Your First Project (as Client)

1. Register another account with role "Client"
2. Login with client credentials
3. Click "Post Project"
4. Fill in project details
5. Submit the project

### Browse and Bid (as Freelancer)

1. Login as freelancer
2. Go to "Projects" page
3. Browse available projects
4. Click "View Details" on any project
5. Submit a bid with your proposal

## 📱 Features to Try

### As a Freelancer:
- ✅ Complete your profile
- ✅ Add skills
- ✅ Browse projects
- ✅ Submit bids
- ✅ View dashboard

### As a Client:
- ✅ Post projects
- ✅ View bids
- ✅ Accept/reject bids
- ✅ Manage projects

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change the PORT in `.env` file or kill the process using that port

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution**: Install dependencies again
```bash
npm install
cd client && npm install
```

### CORS Error
**Solution**: Make sure the proxy is set in `client/package.json`:
```json
"proxy": "http://localhost:5000"
```

## 📚 API Testing with Postman/Thunder Client

### Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "freelancer",
  "skills": ["JavaScript", "React"]
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Project (requires auth token)
```
POST http://localhost:5000/api/projects
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Build a React Website",
  "description": "Need a modern React website",
  "category": "Web Development",
  "skillsRequired": ["React", "JavaScript"],
  "budget": {
    "min": 500,
    "max": 1500
  },
  "budgetType": "fixed",
  "duration": "2-4 weeks",
  "experienceLevel": "intermediate"
}
```

## 🎨 Customization

### Change Theme Colors

Edit `client/src/index.css`:
```css
:root {
  --primary-purple: #6B46C1;  /* Change this */
  --accent-yellow: #FCD34D;   /* Change this */
}
```

### Add New Skills

Edit skill options in:
- `client/src/pages/Register.js`
- `client/src/pages/CreateProject.js`

## 📦 Production Build

### Build Frontend
```bash
cd client
npm run build
```

### Serve Production Build
```bash
# Install serve globally
npm install -g serve

# Serve the build
serve -s client/build -l 3000
```

## 🚀 Next Steps

1. ✅ Explore the dashboard
2. ✅ Create sample projects
3. ✅ Test the bidding system
4. ✅ Upload files
5. ✅ Customize the design
6. ✅ Add more features

## 💡 Tips

- Use MongoDB Compass to view your database
- Check browser console for errors
- Use React DevTools for debugging
- Monitor server logs for API issues

## 🆘 Need Help?

- Check the main README.md for detailed documentation
- Review the code comments
- Check MongoDB connection
- Ensure all dependencies are installed

## 🎉 You're All Set!

Your Freelinx platform is now running. Start building your freelance marketplace!

Happy coding! 🚀
