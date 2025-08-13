import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
import './Analytics.css';

const Analytics = () => {
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    totalBookings: 0,
    confirmedBookings: 0,
    cancelledBookings: 0,
    averageBookingValue: 0,
    topRoutes: [],
    monthlyBookings: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      
      // Get all bookings
      const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
      const bookings = bookingsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Calculate analytics
      const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
      const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
      const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
      const averageBookingValue = bookings.length > 0 ? totalRevenue / bookings.length : 0;

      // Get top routes
      const routeCounts = {};
      bookings.forEach(booking => {
        const route = `${booking.origin} → ${booking.destination}`;
        routeCounts[route] = (routeCounts[route] || 0) + 1;
      });
      
      const topRoutes = Object.entries(routeCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([route, count]) => ({ route, count }));

      // Get monthly bookings (last 6 months)
      const monthlyBookings = [];
      const now = new Date();
      for (let i = 5; i >= 0; i--) {
        const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthName = month.toLocaleDateString('en-US', { month: 'short' });
        const monthBookings = bookings.filter(booking => {
          const bookingDate = new Date(booking.bookingDate);
          return bookingDate.getMonth() === month.getMonth() && 
                 bookingDate.getFullYear() === month.getFullYear();
        }).length;
        
        monthlyBookings.push({ month: monthName, bookings: monthBookings });
      }

      setAnalytics({
        totalRevenue,
        totalBookings: bookings.length,
        confirmedBookings,
        cancelledBookings,
        averageBookingValue,
        topRoutes,
        monthlyBookings
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="analytics-loading">
        <div className="loading-spinner"></div>
        <p>Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h2>Analytics Dashboard</h2>
        <button onClick={loadAnalytics} className="refresh-btn">
          Refresh Data
        </button>
      </div>

      <div className="analytics-grid">
        <div className="metric-card">
          <h3>Total Revenue</h3>
          <p className="metric-value">${analytics.totalRevenue.toLocaleString()}</p>
        </div>
        <div className="metric-card">
          <h3>Total Bookings</h3>
          <p className="metric-value">{analytics.totalBookings}</p>
        </div>
        <div className="metric-card">
          <h3>Confirmed Bookings</h3>
          <p className="metric-value">{analytics.confirmedBookings}</p>
        </div>
        <div className="metric-card">
          <h3>Cancelled Bookings</h3>
          <p className="metric-value">{analytics.cancelledBookings}</p>
        </div>
        <div className="metric-card">
          <h3>Average Booking Value</h3>
          <p className="metric-value">${analytics.averageBookingValue.toFixed(2)}</p>
        </div>
        <div className="metric-card">
          <h3>Success Rate</h3>
          <p className="metric-value">
            {analytics.totalBookings > 0 
              ? ((analytics.confirmedBookings / analytics.totalBookings) * 100).toFixed(1)
              : 0
            }%
          </p>
        </div>
      </div>

      <div className="analytics-charts">
        <div className="chart-section">
          <h3>Top Routes</h3>
          <div className="routes-list">
            {analytics.topRoutes.map((route, index) => (
              <div key={index} className="route-item">
                <span className="route-name">{route.route}</span>
                <span className="route-count">{route.count} bookings</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-section">
          <h3>Monthly Bookings</h3>
          <div className="monthly-chart">
            {analytics.monthlyBookings.map((month, index) => (
              <div key={index} className="month-bar">
                <div 
                  className="bar" 
                  style={{ 
                    height: `${Math.max(month.bookings * 10, 20)}px`,
                    backgroundColor: month.bookings > 0 ? '#007bff' : '#e9ecef'
                  }}
                ></div>
                <span className="month-label">{month.month}</span>
                <span className="month-value">{month.bookings}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics; 