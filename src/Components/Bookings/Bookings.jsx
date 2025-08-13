import React, { useEffect, useState } from "react";

// Mock data and functions for demonstration
const mockCurrentUser = { uid: "user123", email: "user@example.com" };
const mockBookings = [
  {
    id: "1",
    bookingNumber: "SK123456",
    flightNumber: "AA123",
    origin: "New York",
    destination: "Los Angeles",
    departureDate: "2024-12-15T10:30:00",
    returnDate: "2024-12-20T15:45:00",
    passengers: 2,
    cabinClass: "Business",
    totalAmount: 1299.99,
    status: "Confirmed",
    seatNumbers: ["12A", "12B"],
    bookingDate: "2024-11-01T09:15:00",
    passengerDetails: [
      { firstName: "John", lastName: "Doe", dateOfBirth: "1990-05-15", passportNumber: "A12345678", nationality: "US" },
      { firstName: "Jane", lastName: "Doe", dateOfBirth: "1992-08-22", passportNumber: "A87654321", nationality: "US" }
    ]
  },
  {
    id: "2",
    bookingNumber: "SK789012",
    flightNumber: "DL456",
    origin: "Miami",
    destination: "Seattle",
    departureDate: "2024-11-25T14:20:00",
    passengers: 1,
    cabinClass: "Economy",
    totalAmount: 450.00,
    status: "Pending",
    seatNumbers: ["23C"],
    bookingDate: "2024-10-28T16:30:00",
    passengerDetails: [
      { firstName: "Alice", lastName: "Smith", dateOfBirth: "1988-03-10", passportNumber: "B11223344", nationality: "US" }
    ]
  },
  {
    id: "3",
    bookingNumber: "SK345678",
    flightNumber: "UA789",
    origin: "Chicago",
    destination: "Denver",
    departureDate: "2024-10-30T08:15:00",
    passengers: 1,
    cabinClass: "First Class",
    totalAmount: 2100.00,
    status: "Cancelled",
    refundAmount: 1890.00,
    cancellationReason: "Change of plans",
    seatNumbers: ["1A"],
    bookingDate: "2024-10-15T11:45:00",
    passengerDetails: [
      { firstName: "Bob", lastName: "Johnson", dateOfBirth: "1975-12-05", passportNumber: "C99887766", nationality: "US" }
    ]
  }
];

function Bookings() {
  const [currentUser] = useState(mockCurrentUser);
  const [bookings, setBookings] = useState(mockBookings);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAddBooking, setShowAddBooking] = useState(false);
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('bookingDate');
  const [searchTerm, setSearchTerm] = useState('');
  const [cancellationReason, setCancellationReason] = useState('');
  const [refundAmount, setRefundAmount] = useState(0);
  
  const [newBooking, setNewBooking] = useState({
    origin: '',
    destination: '',
    flightNumber: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    cabinClass: 'Economy',
    totalAmount: 0,
    status: 'Confirmed',
    specialRequests: '',
    passengerDetails: [{
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      passportNumber: '',
      nationality: ''
    }]
  });

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    },
    innerContainer: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    header: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      padding: '2rem',
      marginBottom: '2rem',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem'
    },
    headerContent: {
      flex: 1
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: '0 0 0.5rem 0'
    },
    subtitle: {
      color: '#64748b',
      fontSize: '1.1rem',
      margin: 0
    },
    addButton: {
      background: 'linear-gradient(135deg, #10b981, #059669)',
      color: 'white',
      border: 'none',
      borderRadius: '16px',
      padding: '1rem 2rem',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      boxShadow: '0 10px 20px rgba(16, 185, 129, 0.3)',
      transform: 'translateY(0)'
    },
    addButtonHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 20px 40px rgba(16, 185, 129, 0.4)'
    },
    controls: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '1.5rem',
      marginBottom: '2rem',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      display: 'flex',
      gap: '1rem',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    searchBox: {
      flex: 1,
      minWidth: '300px',
      position: 'relative'
    },
    searchInput: {
      width: '100%',
      padding: '0.75rem 1rem 0.75rem 3rem',
      border: '2px solid rgba(102, 126, 234, 0.2)',
      borderRadius: '12px',
      fontSize: '1rem',
      background: 'rgba(255, 255, 255, 0.8)',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    searchIcon: {
      position: 'absolute',
      left: '1rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#667eea',
      fontSize: '1.1rem'
    },
    filterSelect: {
      padding: '0.75rem 1rem',
      border: '2px solid rgba(102, 126, 234, 0.2)',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.8)',
      fontSize: '0.9rem',
      cursor: 'pointer',
      outline: 'none',
      transition: 'all 0.3s ease'
    },
    messageBase: {
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontWeight: '500'
    },
    errorMessage: {
      background: 'linear-gradient(135deg, #f87171, #ef4444)',
      color: 'white',
      boxShadow: '0 10px 20px rgba(248, 113, 113, 0.3)'
    },
    successMessage: {
      background: 'linear-gradient(135deg, #34d399, #10b981)',
      color: 'white',
      boxShadow: '0 10px 20px rgba(52, 211, 153, 0.3)'
    },
    bookingsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '1.5rem'
    },
    bookingCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '1.5rem',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    },
    bookingCardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)'
    },
    statusBadge: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    confirmedStatus: {
      background: 'linear-gradient(135deg, #34d399, #10b981)',
      color: 'white'
    },
    pendingStatus: {
      background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
      color: 'white'
    },
    cancelledStatus: {
      background: 'linear-gradient(135deg, #f87171, #ef4444)',
      color: 'white'
    },
    bookingNumber: {
      fontSize: '0.9rem',
      color: '#64748b',
      marginBottom: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    route: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '1rem'
    },
    cityCode: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#1e293b'
    },
    planeIcon: {
      color: '#667eea',
      fontSize: '1.2rem'
    },
    flightInfo: {
      fontSize: '0.9rem',
      color: '#64748b',
      marginBottom: '1rem'
    },
    detailsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '0.5rem',
      marginBottom: '1.5rem'
    },
    detailItem: {
      fontSize: '0.9rem'
    },
    detailLabel: {
      color: '#64748b',
      fontWeight: '500'
    },
    detailValue: {
      color: '#1e293b',
      fontWeight: '600'
    },
    priceValue: {
      color: '#10b981',
      fontSize: '1.1rem'
    },
    actions: {
      display: 'flex',
      gap: '0.5rem',
      flexWrap: 'wrap'
    },
    actionButton: {
      padding: '0.75rem 1rem',
      border: 'none',
      borderRadius: '10px',
      fontSize: '0.9rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    viewButton: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white'
    },
    cancelButton: {
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
      color: 'white'
    },
    deleteButton: {
      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
      color: 'white'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    },
    modalContent: {
      background: 'white',
      borderRadius: '20px',
      width: '100%',
      maxWidth: '600px',
      maxHeight: '90vh',
      overflow: 'auto',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)'
    },
    modalHeader: {
      padding: '1.5rem',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
      borderRadius: '20px 20px 0 0'
    },
    modalTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#1e293b',
      margin: 0
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      color: '#64748b',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '8px',
      transition: 'all 0.3s ease'
    },
    modalBody: {
      padding: '1.5rem'
    },
    formSection: {
      marginBottom: '2rem'
    },
    sectionTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '1rem'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '0.5rem'
    },
    input: {
      padding: '0.75rem',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    textarea: {
      padding: '0.75rem',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      outline: 'none',
      resize: 'vertical',
      minHeight: '100px'
    },
    select: {
      padding: '0.75rem',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '1rem',
      background: 'white',
      cursor: 'pointer',
      outline: 'none'
    },
    modalActions: {
      padding: '1.5rem',
      borderTop: '1px solid #e2e8f0',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '1rem',
      background: '#f8fafc',
      borderRadius: '0 0 20px 20px'
    },
    submitButton: {
      background: 'linear-gradient(135deg, #10b981, #059669)',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '10px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    cancelModalButton: {
      background: '#6b7280',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '10px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    noBookings: {
      textAlign: 'center',
      padding: '3rem',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    noBookingsIcon: {
      fontSize: '4rem',
      color: '#94a3b8',
      marginBottom: '1rem'
    },
    detailSection: {
      marginBottom: '1.5rem',
      paddingBottom: '1.5rem',
      borderBottom: '1px solid #e2e8f0'
    },
    detailGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem'
    },
    passengerCard: {
      background: '#f8fafc',
      padding: '1rem',
      borderRadius: '10px',
      marginBottom: '1rem'
    }
  };

  // Utility functions
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Invalid Date';
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Confirmed':
        return styles.confirmedStatus;
      case 'Pending':
        return styles.pendingStatus;
      case 'Cancelled':
        return styles.cancelledStatus;
      default:
        return styles.confirmedStatus;
    }
  };

  const calculateRefund = (booking) => {
    const departureDate = new Date(booking.departureDate);
    const now = new Date();
    const daysUntilDeparture = Math.ceil((departureDate - now) / (1000 * 60 * 60 * 24));
    
    let refundPercentage = 0;
    if (daysUntilDeparture > 7) refundPercentage = 0.9;
    else if (daysUntilDeparture > 3) refundPercentage = 0.7;
    else if (daysUntilDeparture > 1) refundPercentage = 0.5;
    else refundPercentage = 0.1;
    
    return Math.round(booking.totalAmount * refundPercentage * 100) / 100;
  };

  // Filter and sort bookings
  const filteredBookings = bookings
    .filter(booking => {
      const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
      const matchesSearch = booking.bookingNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           booking.flightNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           booking.origin?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           booking.destination?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'bookingDate':
          return new Date(b.bookingDate) - new Date(a.bookingDate);
        case 'departureDate':
          return new Date(a.departureDate) - new Date(b.departureDate);
        case 'totalAmount':
          return b.totalAmount - a.totalAmount;
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowBookingDetails(true);
  };

  const handleCancelBooking = (booking) => {
    setSelectedBooking(booking);
    setRefundAmount(calculateRefund(booking));
    setShowCancelModal(true);
  };

  const handleConfirmCancellation = () => {
    if (!cancellationReason.trim()) {
      setError('Please provide a cancellation reason');
      return;
    }
    
    // Update booking status
    setBookings(prev => prev.map(booking => 
      booking.id === selectedBooking.id 
        ? { ...booking, status: 'Cancelled', refundAmount, cancellationReason }
        : booking
    ));
    
    setSuccess(`Booking cancelled successfully! Refund amount: ${formatPrice(refundAmount)}`);
    setShowCancelModal(false);
    setSelectedBooking(null);
    setCancellationReason('');
    setTimeout(() => setSuccess(''), 5000);
  };

  const handleDeleteBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      setBookings(prev => prev.filter(booking => booking.id !== bookingId));
      setSuccess('Booking deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const handleAddBooking = (e) => {
    e.preventDefault();
    const newId = Date.now().toString();
    const bookingToAdd = {
      ...newBooking,
      id: newId,
      bookingNumber: `SK${Date.now().toString().slice(-6)}`,
      bookingDate: new Date().toISOString(),
      seatNumbers: [`${Math.floor(Math.random() * 30) + 1}A`]
    };
    
    setBookings(prev => [bookingToAdd, ...prev]);
    setShowAddBooking(false);
    setSuccess('Booking added successfully!');
    setTimeout(() => setSuccess(''), 5000);
    
    // Reset form
    setNewBooking({
      origin: '',
      destination: '',
      flightNumber: '',
      departureDate: '',
      returnDate: '',
      passengers: 1,
      cabinClass: 'Economy',
      totalAmount: 0,
      status: 'Confirmed',
      specialRequests: '',
      passengerDetails: [{
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        passportNumber: '',
        nationality: ''
      }]
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.innerContainer}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerContent}>
            <h1 style={styles.title}>My Bookings</h1>
            <p style={styles.subtitle}>Manage your flight reservations and travel plans</p>
          </div>
          <button 
            style={styles.addButton}
            onClick={() => setShowAddBooking(true)}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.addButtonHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.addButton)}
          >
            ✈️ Add New Booking
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div style={{...styles.messageBase, ...styles.errorMessage}}>
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div style={{...styles.messageBase, ...styles.successMessage}}>
            ✅ {success}
          </div>
        )}

        {/* Controls */}
        <div style={styles.controls}>
          <div style={styles.searchBox}>
            <div style={styles.searchIcon}>🔍</div>
            <input
              style={styles.searchInput}
              type="text"
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            style={styles.filterSelect}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <select
            style={styles.filterSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="bookingDate">Booking Date</option>
            <option value="departureDate">Departure Date</option>
            <option value="totalAmount">Price</option>
            <option value="status">Status</option>
          </select>
        </div>

        {/* Bookings Grid */}
        {filteredBookings.length === 0 ? (
          <div style={styles.noBookings}>
            <div style={styles.noBookingsIcon}>✈️</div>
            <h3>No bookings found</h3>
            <p>Start by adding your first booking!</p>
          </div>
        ) : (
          <div style={styles.bookingsGrid}>
            {filteredBookings.map(booking => (
              <div 
                key={booking.id} 
                style={styles.bookingCard}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.bookingCardHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.bookingCard)}
              >
                <div style={{...styles.statusBadge, ...getStatusStyle(booking.status)}}>
                  {booking.status}
                </div>

                <div style={styles.bookingNumber}>
                  🎫 {booking.bookingNumber}
                </div>

                <div style={styles.route}>
                  <div style={styles.cityCode}>{booking.origin}</div>
                  <div style={styles.planeIcon}>✈️</div>
                  <div style={styles.cityCode}>{booking.destination}</div>
                </div>

                <div style={styles.flightInfo}>
                  Flight {booking.flightNumber} • {booking.cabinClass}
                </div>

                <div style={styles.detailsGrid}>
                  <div style={styles.detailItem}>
                    <div style={styles.detailLabel}>Departure</div>
                    <div style={styles.detailValue}>{formatDate(booking.departureDate)}</div>
                  </div>
                  
                  <div style={styles.detailItem}>
                    <div style={styles.detailLabel}>Passengers</div>
                    <div style={styles.detailValue}>{booking.passengers}</div>
                  </div>

                  <div style={styles.detailItem}>
                    <div style={styles.detailLabel}>Seats</div>
                    <div style={styles.detailValue}>{booking.seatNumbers?.join(', ')}</div>
                  </div>

                  <div style={styles.detailItem}>
                    <div style={styles.detailLabel}>Total</div>
                    <div style={{...styles.detailValue, ...styles.priceValue}}>
                      {formatPrice(booking.totalAmount)}
                    </div>
                  </div>
                </div>

                <div style={styles.actions}>
                  <button 
                    style={{...styles.actionButton, ...styles.viewButton}}
                    onClick={() => handleViewDetails(booking)}
                  >
                    👁️ View Details
                  </button>
                  
                  {booking.status !== 'Cancelled' && (
                    <button 
                      style={{...styles.actionButton, ...styles.cancelButton}}
                      onClick={() => handleCancelBooking(booking)}
                    >
                      ❌ Cancel
                    </button>
                  )}
                  
                  <button 
                    style={{...styles.actionButton, ...styles.deleteButton}}
                    onClick={() => handleDeleteBooking(booking.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Booking Modal */}
        {showAddBooking && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>✈️ Add New Booking</h3>
                <button 
                  style={styles.closeButton}
                  onClick={() => setShowAddBooking(false)}
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleAddBooking}>
                <div style={styles.modalBody}>
                  <div style={styles.formSection}>
                    <h4 style={styles.sectionTitle}>🛫 Flight Information</h4>
                    
                    <div style={styles.formRow}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Origin *</label>
                        <input
                          style={styles.input}
                          type="text"
                          value={newBooking.origin}
                          onChange={(e) => setNewBooking(prev => ({...prev, origin: e.target.value}))}
                          required
                          placeholder="e.g., New York"
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Destination *</label>
                        <input
                          style={styles.input}
                          type="text"
                          value={newBooking.destination}
                          onChange={(e) => setNewBooking(prev => ({...prev, destination: e.target.value}))}
                          required
                          placeholder="e.g., Los Angeles"
                        />
                      </div>
                    </div>

                    <div style={styles.formRow}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Flight Number *</label>
                        <input
                          style={styles.input}
                          type="text"
                          value={newBooking.flightNumber}
                          onChange={(e) => setNewBooking(prev => ({...prev, flightNumber: e.target.value}))}
                          required
                          placeholder="e.g., AA123"
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Total Amount ($) *</label>
                        <input
                          style={styles.input}
                          type="number"
                          value={newBooking.totalAmount}
                          onChange={(e) => setNewBooking(prev => ({...prev, totalAmount: parseFloat(e.target.value) || 0}))}
                          required
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div style={styles.formRow}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Departure Date *</label>
                        <input
                          style={styles.input}
                          type="datetime-local"
                          value={newBooking.departureDate}
                          onChange={(e) => setNewBooking(prev => ({...prev, departureDate: e.target.value}))}
                          required
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Return Date (Optional)</label>
                        <input
                          style={styles.input}
                          type="datetime-local"
                          value={newBooking.returnDate}
                          onChange={(e) => setNewBooking(prev => ({...prev, returnDate: e.target.value}))}
                        />
                      </div>
                    </div>

                    <div style={styles.formRow}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Passengers *</label>
                        <input
                          style={styles.input}
                          type="number"
                          value={newBooking.passengers}
                          onChange={(e) => setNewBooking(prev => ({...prev, passengers: parseInt(e.target.value) || 1}))}
                          required
                          min="1"
                          max="10"
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Cabin Class *</label>
                        <select
                          style={styles.select}
                          value={newBooking.cabinClass}
                          onChange={(e) => setNewBooking(prev => ({...prev, cabinClass: e.target.value}))}
                          required
                        >
                          <option value="Economy">Economy</option>
                          <option value="Premium Economy">Premium Economy</option>
                          <option value="Business">Business</option>
                          <option value="First Class">First Class</option>
                        </select>
                      </div>
                    </div>

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Special Requests</label>
                      <textarea
                        style={styles.textarea}
                        value={newBooking.specialRequests}
                        onChange={(e) => setNewBooking(prev => ({...prev, specialRequests: e.target.value}))}
                        placeholder="Any special requests or notes..."
                      />
                    </div>
                  </div>

                  <div style={styles.formSection}>
                    <h4 style={styles.sectionTitle}>👤 Passenger Details</h4>
                    <div style={styles.formRow}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>First Name *</label>
                        <input
                          style={styles.input}
                          type="text"
                          value={newBooking.passengerDetails[0]?.firstName || ''}
                          onChange={(e) => setNewBooking(prev => ({
                            ...prev,
                            passengerDetails: [{
                              ...prev.passengerDetails[0],
                              firstName: e.target.value
                            }]
                          }))}
                          required
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Last Name *</label>
                        <input
                          style={styles.input}
                          type="text"
                          value={newBooking.passengerDetails[0]?.lastName || ''}
                          onChange={(e) => setNewBooking(prev => ({
                            ...prev,
                            passengerDetails: [{
                              ...prev.passengerDetails[0],
                              lastName: e.target.value
                            }]
                          }))}
                          required
                        />
                      </div>
                    </div>
                    <div style={styles.formRow}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Date of Birth *</label>
                        <input
                          style={styles.input}
                          type="date"
                          value={newBooking.passengerDetails[0]?.dateOfBirth || ''}
                          onChange={(e) => setNewBooking(prev => ({
                            ...prev,
                            passengerDetails: [{
                              ...prev.passengerDetails[0],
                              dateOfBirth: e.target.value
                            }]
                          }))}
                          required
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Passport Number *</label>
                        <input
                          style={styles.input}
                          type="text"
                          value={newBooking.passengerDetails[0]?.passportNumber || ''}
                          onChange={(e) => setNewBooking(prev => ({
                            ...prev,
                            passengerDetails: [{
                              ...prev.passengerDetails[0],
                              passportNumber: e.target.value
                            }]
                          }))}
                          required
                        />
                      </div>
                    </div>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Nationality *</label>
                      <input
                        style={styles.input}
                        type="text"
                        value={newBooking.passengerDetails[0]?.nationality || ''}
                        onChange={(e) => setNewBooking(prev => ({
                          ...prev,
                          passengerDetails: [{
                            ...prev.passengerDetails[0],
                            nationality: e.target.value
                          }]
                        }))}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div style={styles.modalActions}>
                  <button 
                    type="button" 
                    style={styles.cancelModalButton}
                    onClick={() => setShowAddBooking(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" style={styles.submitButton}>
                    💾 Add Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Booking Details Modal */}
        {showBookingDetails && selectedBooking && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>📋 Booking Details</h3>
                <button 
                  style={styles.closeButton}
                  onClick={() => setShowBookingDetails(false)}
                >
                  ✕
                </button>
              </div>
              
              <div style={styles.modalBody}>
                <div style={styles.detailSection}>
                  <h4 style={styles.sectionTitle}>✈️ Flight Information</h4>
                  <div style={styles.detailGrid}>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Booking Number</div>
                      <div style={styles.detailValue}>{selectedBooking.bookingNumber}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Flight Number</div>
                      <div style={styles.detailValue}>{selectedBooking.flightNumber}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Route</div>
                      <div style={styles.detailValue}>{selectedBooking.origin} → {selectedBooking.destination}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Departure</div>
                      <div style={styles.detailValue}>{formatDate(selectedBooking.departureDate)}</div>
                    </div>
                    {selectedBooking.returnDate && (
                      <div style={styles.detailItem}>
                        <div style={styles.detailLabel}>Return</div>
                        <div style={styles.detailValue}>{formatDate(selectedBooking.returnDate)}</div>
                      </div>
                    )}
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Class</div>
                      <div style={styles.detailValue}>{selectedBooking.cabinClass}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Total Amount</div>
                      <div style={{...styles.detailValue, ...styles.priceValue}}>
                        {formatPrice(selectedBooking.totalAmount)}
                      </div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Status</div>
                      <div style={{...styles.detailValue, color: selectedBooking.status === 'Confirmed' ? '#10b981' : selectedBooking.status === 'Pending' ? '#f59e0b' : '#ef4444'}}>
                        {selectedBooking.status}
                      </div>
                    </div>
                  </div>
                </div>

                {selectedBooking.passengerDetails && selectedBooking.passengerDetails.length > 0 && (
                  <div style={styles.detailSection}>
                    <h4 style={styles.sectionTitle}>👥 Passenger Details</h4>
                    {selectedBooking.passengerDetails.map((passenger, index) => (
                      <div key={index} style={styles.passengerCard}>
                        <h5 style={{margin: '0 0 0.5rem 0', color: '#374151'}}>Passenger {index + 1}</h5>
                        <div style={styles.detailGrid}>
                          <div style={styles.detailItem}>
                            <div style={styles.detailLabel}>Name</div>
                            <div style={styles.detailValue}>{passenger.firstName} {passenger.lastName}</div>
                          </div>
                          <div style={styles.detailItem}>
                            <div style={styles.detailLabel}>Date of Birth</div>
                            <div style={styles.detailValue}>{passenger.dateOfBirth}</div>
                          </div>
                          <div style={styles.detailItem}>
                            <div style={styles.detailLabel}>Passport</div>
                            <div style={styles.detailValue}>{passenger.passportNumber}</div>
                          </div>
                          <div style={styles.detailItem}>
                            <div style={styles.detailLabel}>Nationality</div>
                            <div style={styles.detailValue}>{passenger.nationality}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedBooking.seatNumbers && (
                  <div style={styles.detailSection}>
                    <h4 style={styles.sectionTitle}>🪑 Seat Assignment</h4>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Seat Numbers</div>
                      <div style={styles.detailValue}>{selectedBooking.seatNumbers.join(', ')}</div>
                    </div>
                  </div>
                )}

                {selectedBooking.status === 'Cancelled' && (
                  <div style={styles.detailSection}>
                    <h4 style={styles.sectionTitle}>❌ Cancellation Details</h4>
                    {selectedBooking.cancellationReason && (
                      <div style={styles.detailItem}>
                        <div style={styles.detailLabel}>Reason</div>
                        <div style={styles.detailValue}>{selectedBooking.cancellationReason}</div>
                      </div>
                    )}
                    {selectedBooking.refundAmount && (
                      <div style={styles.detailItem}>
                        <div style={styles.detailLabel}>Refund Amount</div>
                        <div style={{...styles.detailValue, color: '#ef4444'}}>
                          {formatPrice(selectedBooking.refundAmount)}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={styles.modalActions}>
                {selectedBooking.status !== 'Cancelled' && (
                  <button 
                    style={{...styles.actionButton, ...styles.cancelButton}}
                    onClick={() => {
                      setShowBookingDetails(false);
                      handleCancelBooking(selectedBooking);
                    }}
                  >
                    ❌ Cancel Booking
                  </button>
                )}
                <button 
                  style={styles.cancelModalButton}
                  onClick={() => setShowBookingDetails(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cancel Booking Modal */}
        {showCancelModal && selectedBooking && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>⚠️ Cancel Booking</h3>
                <button 
                  style={styles.closeButton}
                  onClick={() => {
                    setShowCancelModal(false);
                    setSelectedBooking(null);
                    setCancellationReason('');
                  }}
                >
                  ✕
                </button>
              </div>
              
              <div style={styles.modalBody}>
                <div style={{
                  background: 'linear-gradient(135deg, #fef3c7, #fbbf24)',
                  padding: '1rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>⚠️</div>
                  <h4 style={{color: '#92400e', margin: '0 0 0.5rem 0'}}>
                    Are you sure you want to cancel this booking?
                  </h4>
                  <p style={{color: '#92400e', margin: 0, fontSize: '0.9rem'}}>
                    This action will cancel your flight and process a refund based on our cancellation policy.
                  </p>
                </div>

                <div style={{
                  background: '#f8fafc',
                  padding: '1rem',
                  borderRadius: '12px',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{color: '#374151', margin: '0 0 1rem 0'}}>📋 Booking Summary</h4>
                  <div style={styles.detailGrid}>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Flight</div>
                      <div style={styles.detailValue}>{selectedBooking.flightNumber}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Route</div>
                      <div style={styles.detailValue}>{selectedBooking.origin} → {selectedBooking.destination}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Departure</div>
                      <div style={styles.detailValue}>{formatDate(selectedBooking.departureDate)}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Original Amount</div>
                      <div style={styles.detailValue}>{formatPrice(selectedBooking.totalAmount)}</div>
                    </div>
                    <div style={styles.detailItem}>
                      <div style={styles.detailLabel}>Refund Amount</div>
                      <div style={{...styles.detailValue, color: '#ef4444', fontSize: '1.1rem', fontWeight: '700'}}>
                        {formatPrice(refundAmount)}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Cancellation Reason *</label>
                  <textarea
                    style={styles.textarea}
                    value={cancellationReason}
                    onChange={(e) => setCancellationReason(e.target.value)}
                    placeholder="Please provide a reason for cancellation..."
                    required
                  />
                </div>

                <div style={{
                  background: '#e0f2fe',
                  padding: '1rem',
                  borderRadius: '12px',
                  marginTop: '1rem'
                }}>
                  <h4 style={{color: '#0369a1', margin: '0 0 0.5rem 0'}}>📋 Cancellation Policy</h4>
                  <div style={{fontSize: '0.9rem', color: '#0369a1'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem'}}>
                      <span>More than 7 days:</span> <strong>90% refund</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem'}}>
                      <span>3-7 days:</span> <strong>70% refund</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem'}}>
                      <span>1-3 days:</span> <strong>50% refund</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between'}}>
                      <span>Same day:</span> <strong>10% refund</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div style={styles.modalActions}>
                <button 
                  style={styles.cancelModalButton}
                  onClick={() => {
                    setShowCancelModal(false);
                    setSelectedBooking(null);
                    setCancellationReason('');
                  }}
                >
                  Keep Booking
                </button>
                <button 
                  style={{
                    ...styles.submitButton,
                    background: cancellationReason.trim() ? 'linear-gradient(135deg, #ef4444, #dc2626)' : '#9ca3af',
                    cursor: cancellationReason.trim() ? 'pointer' : 'not-allowed'
                  }}
                  onClick={handleConfirmCancellation}
                  disabled={!cancellationReason.trim()}
                >
                  ❌ Confirm Cancellation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Bookings;