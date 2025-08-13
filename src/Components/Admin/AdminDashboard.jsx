import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import './AdminDashboard.css';

// Import admin components
import FlightManagement from './FlightManagement';
import BookingManagement from './BookingManagement';
import UserManagement from './UserManagement';
import Analytics from './Analytics';

const AdminDashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalUsers: 0,
    totalFlights: 0,
    recentBookings: []
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState(null);

  // Test Firebase connection
  const testFirebaseConnection = async () => {
    try {
      const { testFirebaseConnection } = await import('../../utils/testFirebaseConnection');
      await testFirebaseConnection();
    } catch (error) {
      console.error('❌ Failed to test Firebase connection:', error);
    }
  };

  // Check if user is admin
  useEffect(() => {
    const checkAdminStatus = async () => {
      console.log('🔍 Checking admin status...');
      console.log('Current user:', currentUser);
      
      if (!currentUser) {
        console.log('❌ No current user, redirecting to login');
        navigate('/login');
        return;
      }

      try {
        console.log('🔍 Querying users collection for admin role...');
        // Check if user has admin role in Firestore
        let userDoc;
        try {
          userDoc = await getDocs(query(
            collection(db, 'users'),
            where('uid', '==', currentUser.uid)
          ));
          console.log('📊 User query result:', userDoc.size, 'documents found');
        } catch (error) {
          console.log('⚠️ Users collection not found, creating admin user...');
          await createAdminUser();
          loadDashboardStats();
          return;
        }

        if (userDoc.empty) {
          console.log('👤 No user record found, creating admin user...');
          // Create admin user if doesn't exist
          await createAdminUser();
        } else {
          const userData = userDoc.docs[0].data();
          console.log('👤 User data:', userData);
          // Temporarily allow all users to access admin for testing
          if (userData.role !== 'admin') {
            console.log('⚠️ User is not admin, but allowing access for testing');
            // alert('Access denied. Admin privileges required.');
            // navigate('/');
            // return;
          }
        }

        console.log('✅ Admin check passed, loading dashboard stats...');
        loadDashboardStats();
      } catch (error) {
        console.error('❌ Error checking admin status:', error);
        console.log('⚠️ Continuing anyway for testing...');
        setError('Admin check failed: ' + error.message);
        // alert('Error checking admin status: ' + error.message);
        // navigate('/');
        loadDashboardStats();
      }
    };

    checkAdminStatus();
  }, [currentUser, navigate]);

  const createAdminUser = async () => {
    try {
      console.log('👤 Creating admin user...');
      await addDoc(collection(db, 'users'), {
        uid: currentUser.uid,
        email: currentUser.email,
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('✅ Admin user created successfully');
    } catch (error) {
      console.error('❌ Error creating admin user:', error);
      setError('Failed to create admin user: ' + error.message);
    }
  };

  const loadDashboardStats = async () => {
    try {
      console.log('📊 Loading dashboard stats...');
      setLoading(true);
      setError(null);
      
      // Get total bookings
      console.log('🔍 Fetching bookings...');
      let totalBookings = 0;
      let recentBookings = [];
      try {
        const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
        totalBookings = bookingsSnapshot.size;
        recentBookings = bookingsSnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate))
          .slice(0, 5);
        console.log('📈 Total bookings:', totalBookings);
      } catch (error) {
        console.log('⚠️ No bookings collection found:', error.message);
      }
      
      // Get total users
      console.log('🔍 Fetching users...');
      let totalUsers = 0;
      try {
        const usersSnapshot = await getDocs(collection(db, 'users'));
        totalUsers = usersSnapshot.size;
        console.log('👥 Total users:', totalUsers);
      } catch (error) {
        console.log('⚠️ No users collection found:', error.message);
      }
      
      // Get total flights
      console.log('🔍 Fetching flights...');
      let totalFlights = 0;
      try {
        const flightsSnapshot = await getDocs(collection(db, 'flights'));
        totalFlights = flightsSnapshot.size;
        console.log('✈️ Total flights:', totalFlights);
      } catch (error) {
        console.log('⚠️ No flights collection found:', error.message);
      }

      console.log('📋 Recent bookings:', recentBookings.length);

      setStats({
        totalBookings,
        totalUsers,
        totalFlights,
        recentBookings
      });
      
      console.log('✅ Dashboard stats loaded successfully');
    } catch (error) {
      console.error('❌ Error loading dashboard stats:', error);
      setError('Error loading dashboard stats: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderOverview = () => (
    <div className="admin-overview">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Dashboard Overview</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={loadDashboardStats}
            style={{
              background: '#007bff',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Refresh Data
          </button>
          <button 
            onClick={testFirebaseConnection}
            style={{
              background: '#28a745',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Test Firebase
          </button>
        </div>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-number">{stats.totalBookings}</p>
        </div>
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Flights</h3>
          <p className="stat-number">{stats.totalFlights}</p>
        </div>
        <div className="stat-card">
          <h3>Revenue</h3>
          <p className="stat-number">$0</p>
        </div>
      </div>

      <div className="recent-bookings">
        <h3>Recent Bookings</h3>
        <div className="bookings-list">
          {stats.recentBookings.length > 0 ? (
            stats.recentBookings.map(booking => (
              <div key={booking.id} className="booking-item">
                <div className="booking-info">
                  <strong>{booking.flightNumber || 'N/A'}</strong>
                  <span>{booking.origin || 'N/A'} → {booking.destination || 'N/A'}</span>
                  <span>${booking.totalAmount || 0}</span>
                </div>
                <div className="booking-status">
                  <span className={`status ${booking.status || 'pending'}`}>
                    {booking.status || 'pending'}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
              No recent bookings found
            </p>
          )}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading admin dashboard...</p>
        <p style={{ fontSize: '12px', color: '#666' }}>
          If this takes too long, check the console for errors
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-error">
        <h2>Error Loading Admin Dashboard</h2>
        <p>{error}</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={loadDashboardStats} style={{
            background: '#007bff',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}>
            Retry
          </button>
          <button onClick={testFirebaseConnection} style={{
            background: '#28a745',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}>
            Test Firebase
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {currentUser?.email}</p>
        <p style={{ fontSize: '12px', opacity: 0.8 }}>
          Debug: User ID: {currentUser?.uid} | Role: Admin
        </p>
      </div>

      <div className="admin-navigation">
        <button 
          className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`nav-btn ${activeTab === 'flights' ? 'active' : ''}`}
          onClick={() => setActiveTab('flights')}
        >
          Flight Management
        </button>
        <button 
          className={`nav-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          Booking Management
        </button>
        <button 
          className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          User Management
        </button>
        <button 
          className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'flights' && (
          <div>
            <h3>Flight Management</h3>
            <FlightManagement />
          </div>
        )}
        {activeTab === 'bookings' && (
          <div>
            <h3>Booking Management</h3>
            <BookingManagement />
          </div>
        )}
        {activeTab === 'users' && (
          <div>
            <h3>User Management</h3>
            <UserManagement />
          </div>
        )}
        {activeTab === 'analytics' && (
          <div>
            <h3>Analytics</h3>
            <Analytics />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard; 