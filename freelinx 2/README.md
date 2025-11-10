# Freelinx - Student Freelance Hub

A full-stack MERN (MongoDB, Express, React, Node.js) freelancing platform designed for students and young freelancers.

## 🚀 Features

### Authentication & Security
- ✅ Secure JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes and authorization
- ✅ Rate limiting and security headers
- ✅ Input validation and sanitization

### User Management
- ✅ User registration (Freelancer/Client roles)
- ✅ Profile management with skills
- ✅ Portfolio builder for freelancers
- ✅ User ratings and reviews

### Project Management
- ✅ Post projects (Clients)
- ✅ Browse and filter projects
- ✅ Project categories and skill matching
- ✅ Budget ranges and duration tracking

### Bidding System
- ✅ Submit bids on projects (Freelancers)
- ✅ View and manage bids (Clients)
- ✅ Accept/reject bids
- ✅ Proposal attachments

### File Upload
- ✅ Secure file upload with Multer
- ✅ File type validation
- ✅ Size limits (10MB)
- ✅ Support for multiple file formats

### UI/UX
- ✅ Modern, responsive design
- ✅ Purple theme with yellow accents
- ✅ Smooth animations and transitions
- ✅ Mobile-first approach
- ✅ Toast notifications

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Helmet** - Security headers
- **Express Validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Context API** - State management

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd freelinx
```

2. **Install dependencies**
```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

3. **Environment Variables**

Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/freelinx
JWT_SECRET=your-super-secret-jwt-key-change-this
```

4. **Start MongoDB**

Make sure MongoDB is running on your system:
```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas (cloud) by updating the MONGODB_URI in .env

5. **Run the application**

```bash
# Run both server and client concurrently
npm run dev

# Or run separately:
# Terminal 1 - Server
npm run server

# Terminal 2 - Client
npm run client
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
freelinx/
├── server/
│   ├── models/          # Database models
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Bid.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── projects.js
│   │   ├── bids.js
│   │   └── upload.js
│   ├── middleware/      # Custom middleware
│   │   └── auth.js
│   └── server.js        # Entry point
├── client/
│   ├── public/
│   └── src/
│       ├── components/  # Reusable components
│       ├── context/     # Context providers
│       ├── pages/       # Page components
│       ├── App.js
│       └── index.js
├── uploads/             # Uploaded files
├── .env.example
├── package.json
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/portfolio` - Add portfolio item
- `DELETE /api/users/portfolio/:itemId` - Delete portfolio item

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (Client only)
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Bids
- `POST /api/bids` - Create bid (Freelancer only)
- `GET /api/bids/project/:projectId` - Get project bids
- `GET /api/bids/my-bids` - Get freelancer's bids
- `PUT /api/bids/:id/accept` - Accept bid (Client only)

### File Upload
- `POST /api/upload/single` - Upload single file
- `POST /api/upload/multiple` - Upload multiple files

## 🎨 Design Features

- **Color Scheme**: Purple (#6B46C1) with yellow accents (#FCD34D)
- **Typography**: Inter font family
- **Responsive**: Mobile-first design
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: High contrast and keyboard navigation

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Helmet for security headers
- Input validation and sanitization
- File upload restrictions
- CORS configuration
- Protected routes

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Push to deployment platform
3. Ensure MongoDB connection string is set

### Frontend (Vercel/Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the build folder
3. Set API URL environment variable

## 📝 Future Enhancements

- [ ] Real-time messaging system
- [ ] Payment integration (Stripe/PayPal)
- [ ] Advanced search and filters
- [ ] Email notifications
- [ ] Video call integration
- [ ] Skill assessments and certifications
- [ ] Analytics dashboard
- [ ] Review and rating system
- [ ] Dispute resolution
- [ ] Mobile app (React Native)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for students and young freelancers

## 🙏 Acknowledgments

- Design inspiration from modern freelancing platforms
- MERN stack community
- Open source contributors
