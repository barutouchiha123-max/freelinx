# 🚀 Freelinx Deployment Guide

Complete guide to deploy your Freelinx application to production.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [MongoDB Setup](#mongodb-setup)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment](#post-deployment)

---

## Prerequisites

Before deploying, ensure you have:
- ✅ GitHub account
- ✅ MongoDB Atlas account (free tier available)
- ✅ Render/Railway/Heroku account (for backend)
- ✅ Vercel/Netlify account (for frontend)
- ✅ Domain name (optional)

---

## MongoDB Setup

### Option 1: MongoDB Atlas (Recommended)

1. **Create Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free account

2. **Create Cluster**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select region closest to your users
   - Click "Create Cluster"

3. **Setup Database Access**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Create username and password
   - Set permissions to "Read and write to any database"
   - Click "Add User"

4. **Setup Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `freelinx`

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/freelinx?retryWrites=true&w=majority
```

---

## Backend Deployment

### Option A: Render (Recommended - Free Tier)

1. **Prepare Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [Render](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: freelinx-api
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `node server/server.js`
     - **Plan**: Free

3. **Add Environment Variables**
   - In Render dashboard, go to "Environment"
   - Add variables:
     ```
     NODE_ENV=production
     PORT=5000
     MONGODB_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your-super-secret-jwt-key-production
     ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note your API URL: `https://freelinx-api.onrender.com`

### Option B: Railway

1. **Deploy on Railway**
   - Go to [Railway](https://railway.app)
   - Click "Start a New Project"
   - Choose "Deploy from GitHub repo"
   - Select your repository

2. **Configure**
   - Railway auto-detects Node.js
   - Add environment variables in Settings
   - Deploy automatically

3. **Get URL**
   - Find your app URL in Railway dashboard

### Option C: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login and Create App**
   ```bash
   heroku login
   heroku create freelinx-api
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_connection_string
   heroku config:set JWT_SECRET=your_secret_key
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

---

## Frontend Deployment

### Option A: Vercel (Recommended)

1. **Prepare Build**
   - Update `client/package.json` to add homepage:
   ```json
   "homepage": ".",
   ```

2. **Update API URL**
   - Create `client/.env.production`:
   ```env
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

   - Update axios base URL in `client/src/context/AuthContext.js`:
   ```javascript
   axios.defaults.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
   ```

3. **Deploy on Vercel**
   - Go to [Vercel](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Create React App
     - **Root Directory**: client
     - **Build Command**: `npm run build`
     - **Output Directory**: build

4. **Add Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build (2-5 minutes)
   - Your app will be live at: `https://freelinx.vercel.app`

### Option B: Netlify

1. **Build Locally**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy on Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `client/build` folder
   - Or connect GitHub repository

3. **Configure**
   - Build command: `npm run build`
   - Publish directory: `build`
   - Base directory: `client`

4. **Add Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add `REACT_APP_API_URL`

5. **Setup Redirects**
   - Create `client/public/_redirects`:
   ```
   /*    /index.html   200
   ```

---

## Environment Variables

### Backend (.env)
```env
# Production
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/freelinx

# Security
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# File Upload (Optional)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://your-backend-url.onrender.com
```

---

## Post-Deployment

### 1. Test Your Application

**Backend Health Check**:
```bash
curl https://your-backend-url.onrender.com/api/auth/me
```

**Frontend Check**:
- Visit your frontend URL
- Try registering a new user
- Test login functionality
- Create a project
- Submit a bid

### 2. Setup Custom Domain (Optional)

**For Vercel**:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

**For Render**:
1. Go to Settings → Custom Domains
2. Add your domain
3. Update DNS records

### 3. Enable HTTPS

Both Vercel and Render provide free SSL certificates automatically.

### 4. Setup Monitoring

**Backend Monitoring**:
- Use Render's built-in logs
- Setup error tracking (Sentry)
- Monitor API response times

**Frontend Monitoring**:
- Use Vercel Analytics
- Setup Google Analytics
- Monitor Core Web Vitals

### 5. Backup Strategy

**Database Backups**:
- MongoDB Atlas provides automatic backups
- Setup additional backup schedule
- Test restore process

**Code Backups**:
- Keep GitHub repository updated
- Tag releases
- Maintain changelog

---

## Troubleshooting

### Common Issues

**1. CORS Errors**
```javascript
// server/server.js
app.use(cors({
  origin: ['https://your-frontend-url.vercel.app'],
  credentials: true
}));
```

**2. MongoDB Connection Failed**
- Check connection string
- Verify IP whitelist (0.0.0.0/0)
- Check database user permissions

**3. Build Failures**
- Check Node.js version compatibility
- Verify all dependencies are in package.json
- Check build logs for specific errors

**4. API Not Responding**
- Check environment variables
- Verify backend is running
- Check API URL in frontend

**5. File Upload Issues**
- Ensure uploads directory exists
- Check file size limits
- Verify Multer configuration

---

## Performance Optimization

### Backend
1. **Enable Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Add Caching**
   ```javascript
   app.use((req, res, next) => {
     res.set('Cache-Control', 'public, max-age=300');
     next();
   });
   ```

3. **Database Indexing**
   ```javascript
   userSchema.index({ email: 1 });
   projectSchema.index({ status: 1, createdAt: -1 });
   ```

### Frontend
1. **Code Splitting**
   ```javascript
   const Dashboard = lazy(() => import('./pages/Dashboard'));
   ```

2. **Image Optimization**
   - Use WebP format
   - Lazy load images
   - Compress images

3. **Bundle Analysis**
   ```bash
   npm run build -- --stats
   npx webpack-bundle-analyzer build/bundle-stats.json
   ```

---

## Security Checklist

- [ ] Environment variables are set correctly
- [ ] JWT secret is strong and unique
- [ ] MongoDB connection uses authentication
- [ ] HTTPS is enabled
- [ ] CORS is properly configured
- [ ] Rate limiting is active
- [ ] Input validation is working
- [ ] File upload restrictions are in place
- [ ] Error messages don't expose sensitive data
- [ ] Dependencies are up to date

---

## Maintenance

### Regular Tasks
- **Weekly**: Check error logs
- **Monthly**: Update dependencies
- **Quarterly**: Review security
- **Yearly**: Renew SSL certificates (if manual)

### Monitoring
- Setup uptime monitoring (UptimeRobot)
- Monitor error rates
- Track user growth
- Review performance metrics

---

## Scaling

### When to Scale

**Backend**:
- Response time > 2 seconds
- CPU usage > 80%
- Memory usage > 80%
- Database queries slow

**Frontend**:
- Page load time > 3 seconds
- Bundle size > 1MB
- Lighthouse score < 80

### How to Scale

**Backend**:
1. Upgrade Render plan
2. Add Redis caching
3. Implement load balancing
4. Use CDN for static files

**Frontend**:
1. Implement code splitting
2. Use CDN (Cloudflare)
3. Optimize images
4. Enable service workers

---

## Cost Estimation

### Free Tier (Recommended for Start)
- **MongoDB Atlas**: Free (512MB storage)
- **Render**: Free (750 hours/month)
- **Vercel**: Free (100GB bandwidth)
- **Total**: $0/month

### Paid Tier (For Growth)
- **MongoDB Atlas**: $9/month (2GB storage)
- **Render**: $7/month (512MB RAM)
- **Vercel**: $20/month (1TB bandwidth)
- **Total**: ~$36/month

---

## Support

If you encounter issues:
1. Check the logs
2. Review this guide
3. Check GitHub issues
4. Contact support

---

**Congratulations! Your Freelinx platform is now live! 🎉**

Remember to:
- Monitor your application regularly
- Keep dependencies updated
- Backup your database
- Listen to user feedback
- Iterate and improve

Happy deploying! 🚀
