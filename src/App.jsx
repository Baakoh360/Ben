import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import Footer from './Components/Footer/Footer'
import { AuthProvider, useAuth } from './context/AuthContext'
import About from './Components/About/About'
import Lounge from './Components/Lounge/Lounge'
import Search from './Components/Search/Search'
import Support from './Components/Support/Support'
import Travelers from './Components/Travelers/Travelers'
import UserProfile from './Components/UserProfile/UserProfile'
import Login from './Components/Login/Login'
import Subscribe from './Components/Subscribers/Subscribe'
import Info from './Components/Info/Info'
import Bookings from './Components/Bookings/Bookings'
import AdminDashboard from './Components/Admin/AdminDashboard'

const PrivateRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px'
      }}>
        Loading...
      </div>
    );
  }
  
  return currentUser ? children : <Navigate to="/login" replace />;
}

const PublicRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px'
      }}>
        Loading...
      </div>
    );
  }
  
  return currentUser ? <Navigate to="/" replace /> : children;
}

const App = () => {
  // Initialize EmailJS when app starts
  useEffect(() => {
    const initializeEmailService = async () => {
      try {
        const { initializeEmailJS } = await import('./utils/emailService');
        initializeEmailJS();
        console.log('✅ EmailJS initialized in App component');
      } catch (error) {
        console.error('❌ Failed to initialize EmailJS:', error);
      }
    };

    initializeEmailService();
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />
          <div className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Support />} />
              <Route path="/subscribe" element={<Subscribe />} />
              <Route path="/help" element={<Info />} />
              
              {/* Authentication Routes */}
              <Route path="/login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              
              {/* Protected Routes - Require Login */}
              <Route path="/flights" element={
                <PrivateRoute>
                  <Search />
                </PrivateRoute>
              } />
              <Route path="/destinations" element={
                <PrivateRoute>
                  <Travelers />
                </PrivateRoute>
              } />
              <Route path="/lounge" element={
                <PrivateRoute>
                  <Lounge />
                </PrivateRoute>
              } />
              <Route path="/profile" element={
                <PrivateRoute>
                  <UserProfile />
                </PrivateRoute>
              } />
              <Route path="/my-bookings" element={
                <PrivateRoute>
                  <Bookings />
                </PrivateRoute>
              } />
              <Route path="/admin" element={
                <PrivateRoute>
                  <AdminDashboard />
                </PrivateRoute>
              } />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App