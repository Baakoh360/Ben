import React, { useState, useEffect } from 'react';
import { 
  collection, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy,
  where
} from 'firebase/firestore';
import { db } from '../../firebase';
import './BookingManagement.css';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      console.log('🔍 Loading bookings for admin...');
      setLoading(true);
      setError(null);
      
      // Try to get bookings with error handling
      let bookingsData = [];
      try {
        console.log('📊 Attempting to query bookings collection...');
        const q = query(collection(db, 'bookings'), orderBy('bookingDate', 'desc'));
        console.log('📋 Query created, fetching documents...');
        const snapshot = await getDocs(q);
        console.log('📈 Snapshot received, processing documents...');
        bookingsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        console.log('✅ Loaded', bookingsData.length, 'bookings successfully');
      } catch (error) {
        console.error('❌ Error loading bookings:', error);
        console.error('❌ Error code:', error.code);
        console.error('❌ Error message:', error.message);
        setError(`Failed to load bookings: ${error.message} (Code: ${error.code})`);
        return;
      }
      
      setBookings(bookingsData);
    } catch (error) {
      console.error('❌ Unexpected error:', error);
      setError('Unexpected error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      console.log('🔄 Updating booking status:', bookingId, 'to', newStatus);
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: newStatus,
        updatedAt: new Date()
      });
      console.log('✅ Booking status updated successfully');
      alert('Booking status updated successfully!');
      loadBookings();
    } catch (error) {
      console.error('❌ Error updating booking status:', error);
      alert('Error updating booking status: ' + error.message);
    }
  };

  const handleDeleteBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        console.log('🗑️ Deleting booking:', bookingId);
        await deleteDoc(doc(db, 'bookings', bookingId));
        console.log('✅ Booking deleted successfully');
        alert('Booking deleted successfully!');
        loadBookings();
      } catch (error) {
        console.error('❌ Error deleting booking:', error);
        alert('Error deleting booking: ' + error.message);
      }
    }
  };

  const showBookingDetails = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
    const matchesSearch = 
      booking.flightNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.origin?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.destination?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.userId?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'success';
      case 'cancelled':
        return 'danger';
      case 'pending':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const formatPrice = (price) => {
    if (!price) return '$0';
    return `$${price}`;
  };

  if (loading) {
    return (
      <div className="booking-loading">
        <div className="loading-spinner"></div>
        <p>Loading bookings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="booking-error">
        <h3>Error Loading Bookings</h3>
        <p>{error}</p>
        <button onClick={loadBookings} style={{
          background: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="booking-management">
      <div className="booking-header">
        <h2>Booking Management</h2>
        <div className="booking-stats">
          <span>Total: {bookings.length}</span>
          <span>Confirmed: {bookings.filter(b => b.status === 'confirmed').length}</span>
          <span>Cancelled: {bookings.filter(b => b.status === 'cancelled').length}</span>
        </div>
      </div>

      <div className="booking-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search bookings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="status-filter">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <h3>No Bookings Found</h3>
          <p>There are no bookings in the system yet.</p>
        </div>
      ) : (
        <div className="bookings-table">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Date</th>
                <th>Passengers</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map(booking => (
                <tr key={booking.id}>
                  <td>{booking.id.slice(-8)}</td>
                  <td>{booking.flightNumber || 'N/A'}</td>
                  <td>{booking.origin || 'N/A'} → {booking.destination || 'N/A'}</td>
                  <td>{formatDate(booking.departureDate)}</td>
                  <td>{booking.passengers || 0}</td>
                  <td>{formatPrice(booking.totalAmount)}</td>
                  <td>
                    <span className={`status ${getStatusColor(booking.status)}`}>
                      {booking.status || 'pending'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="view-btn"
                        onClick={() => showBookingDetails(booking)}
                      >
                        View
                      </button>
                      <select
                        className="status-select"
                        value={booking.status || 'pending'}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteBooking(booking.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Booking Details Modal */}
      {showDetailsModal && selectedBooking && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Booking Details</h3>
              <button onClick={() => setShowDetailsModal(false)}>×</button>
            </div>
            <div className="booking-details">
              <div className="detail-section">
                <h4>Flight Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <strong>Flight Number:</strong> {selectedBooking.flightNumber || 'N/A'}
                  </div>
                  <div className="detail-item">
                    <strong>Route:</strong> {selectedBooking.origin || 'N/A'} → {selectedBooking.destination || 'N/A'}
                  </div>
                  <div className="detail-item">
                    <strong>Date:</strong> {formatDate(selectedBooking.departureDate)}
                  </div>
                  <div className="detail-item">
                    <strong>Cabin Class:</strong> {selectedBooking.cabinClass || 'N/A'}
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Passenger Information</h4>
                <div className="passengers-list">
                  {selectedBooking.passengerDetails && selectedBooking.passengerDetails.length > 0 ? (
                    selectedBooking.passengerDetails.map((passenger, index) => (
                      <div key={index} className="passenger-item">
                        <strong>Passenger {index + 1}:</strong>
                        <div>Name: {passenger.firstName} {passenger.lastName}</div>
                        <div>DOB: {passenger.dateOfBirth}</div>
                        <div>Passport: {passenger.passportNumber}</div>
                        <div>Nationality: {passenger.nationality}</div>
                      </div>
                    ))
                  ) : (
                    <p>No passenger details available</p>
                  )}
                </div>
              </div>

              <div className="detail-section">
                <h4>Booking Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <strong>Booking ID:</strong> {selectedBooking.id}
                  </div>
                  <div className="detail-item">
                    <strong>Total Amount:</strong> {formatPrice(selectedBooking.totalAmount)}
                  </div>
                  <div className="detail-item">
                    <strong>Status:</strong> 
                    <span className={`status ${getStatusColor(selectedBooking.status)}`}>
                      {selectedBooking.status || 'pending'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <strong>Booking Date:</strong> {formatDate(selectedBooking.bookingDate)}
                  </div>
                </div>
              </div>

              {selectedBooking.specialRequests && (
                <div className="detail-section">
                  <h4>Special Requests</h4>
                  <p>{selectedBooking.specialRequests}</p>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowDetailsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingManagement; 