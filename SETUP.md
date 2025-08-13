# SkyLink Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Database Configuration (Optional for development)
# MONGODB_URI=mongodb://localhost:27017/skylink
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skylink
```

### 3. Start the Application

#### Development Mode (No Database Required)
```bash
# Start both frontend and backend
npm run dev:full

# Or start separately:
npm run dev          # Frontend only
npm run server:dev   # Backend only
```

#### Production Mode (Database Required)
```bash
# Set up MongoDB first, then:
npm run build        # Build frontend
npm run server       # Start production server
```

## 📊 Database Options

### Option 1: Development Mode (No Database)
- Uses in-memory storage
- Perfect for development and testing
- No installation required
- Data resets on server restart

### Option 2: Local MongoDB
1. Install MongoDB: https://docs.mongodb.com/manual/installation/
2. Start MongoDB service
3. Set `MONGODB_URI=mongodb://localhost:27017/skylink` in `.env`

### Option 3: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/atlas
2. Create a cluster
3. Get connection string
4. Set `MONGODB_URI=your-connection-string` in `.env`

## 🔧 Current Status

✅ **Development Mode**: Working with in-memory storage  
✅ **Authentication**: JWT tokens with secure validation  
✅ **User Management**: Registration, login, profile updates  
✅ **Frontend**: Complete React application  
✅ **API**: RESTful endpoints with validation  
✅ **Security**: CORS, Helmet, Rate Limiting  

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 🧪 Testing the API

### Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 🚀 Ready to Use!

Your SkyLink application is now ready for development and testing! 