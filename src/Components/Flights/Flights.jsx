import React, { useEffect, useState } from "react";

function Flights() {
  // Mock auth context
  const currentUser = { uid: "demo-user" };
  const navigate = (path, options) => console.log("Navigate to:", path, options);
  
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search filters
  const [searchForm, setSearchForm] = useState({
    origin: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    passengers: 1,
    cabinClass: "Economy"
  });
  
  // Additional filters
  const [sortBy, setSortBy] = useState('price');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });
  const [airlines, setAirlines] = useState([]);
  const [selectedAirline, setSelectedAirline] = useState('all');
  const [tripType, setTripType] = useState('oneWay');
  const [showFilters, setShowFilters] = useState(false);

  // Booking modal state
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    passengerDetails: [{
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      passportNumber: '',
      nationality: ''
    }],
    specialRequests: ''
  });

  useEffect(() => {
    // Simulate loading and set sample flights
    setTimeout(() => {
      setSampleFlights();
      setLoading(false);
    }, 1500);
  }, []);

  const setSampleFlights = () => {
    const sampleFlights = [
      {
        id: 'SK101',
        flightNumber: 'SK101',
        origin: 'New York',
        destination: 'London',
        departureDate: '2024-12-25',
        departureTime: '10:00 AM',
        arrivalTime: '10:00 PM',
        duration: '7h 0m',
        price: 450,
        airline: 'SkyLink Airlines',
        seatsAvailable: 45,
        cabinClass: 'Economy',
        aircraft: 'Boeing 787',
        stops: 0
      },
      {
        id: 'SK102',
        flightNumber: 'SK102',
        origin: 'New York',
        destination: 'London',
        departureDate: '2024-12-25',
        departureTime: '2:00 PM',
        arrivalTime: '2:00 AM',
        duration: '7h 0m',
        price: 520,
        airline: 'SkyLink Airlines',
        seatsAvailable: 32,
        cabinClass: 'Premium Economy',
        aircraft: 'Boeing 787',
        stops: 0
      },
      {
        id: 'SK103',
        flightNumber: 'SK103',
        origin: 'New York',
        destination: 'Paris',
        departureDate: '2024-12-25',
        departureTime: '8:00 PM',
        arrivalTime: '8:00 AM',
        duration: '7h 0m',
        price: 380,
        airline: 'SkyLink Airlines',
        seatsAvailable: 28,
        cabinClass: 'Economy',
        aircraft: 'Airbus A350',
        stops: 0
      },
      {
        id: 'SK104',
        flightNumber: 'SK104',
        origin: 'London',
        destination: 'Tokyo',
        departureDate: '2024-12-25',
        departureTime: '11:00 AM',
        arrivalTime: '6:00 AM',
        duration: '12h 0m',
        price: 890,
        airline: 'SkyLink Airlines',
        seatsAvailable: 15,
        cabinClass: 'Business',
        aircraft: 'Boeing 777',
        stops: 1
      },
      {
        id: 'SK105',
        flightNumber: 'SK105',
        origin: 'Paris',
        destination: 'Dubai',
        departureDate: '2024-12-25',
        departureTime: '9:00 AM',
        arrivalTime: '6:00 PM',
        duration: '6h 30m',
        price: 650,
        airline: 'SkyLink Airlines',
        seatsAvailable: 22,
        cabinClass: 'Economy',
        aircraft: 'Airbus A380',
        stops: 0
      }
    ];
    
    setFlights(sampleFlights);
    setFilteredFlights(sampleFlights);
    
    // Extract unique airlines
    const uniqueAirlines = [...new Set(sampleFlights.map(flight => flight.airline))];
    setAirlines(uniqueAirlines);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    let results = flights.filter((flight) => {
      const matchesOrigin = searchForm.origin === "" || 
        flight.origin.toLowerCase().includes(searchForm.origin.toLowerCase());
      const matchesDestination = searchForm.destination === "" || 
        flight.destination.toLowerCase().includes(searchForm.destination.toLowerCase());
      const matchesDate = searchForm.departureDate === "" || 
        flight.departureDate === searchForm.departureDate;
      const matchesPrice = flight.price >= priceRange.min && flight.price <= priceRange.max;
      const matchesAirline = selectedAirline === 'all' || flight.airline === selectedAirline;
      const matchesPassengers = flight.seatsAvailable >= searchForm.passengers;
      
      return matchesOrigin && matchesDestination && matchesDate && 
             matchesPrice && matchesAirline && matchesPassengers;
    });

    results = sortFlights(results, sortBy);
    setFilteredFlights(results);
  };

  const sortFlights = (flightList, sortType) => {
    const sorted = [...flightList];
    
    switch (sortType) {
      case 'price':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'duration':
        return sorted.sort((a, b) => {
          const durationA = parseDuration(a.duration);
          const durationB = parseDuration(b.duration);
          return durationA - durationB;
        });
      case 'departure':
        return sorted.sort((a, b) => {
          const timeA = convertTo24Hour(a.departureTime);
          const timeB = convertTo24Hour(b.departureTime);
          return timeA.localeCompare(timeB);
        });
      case 'airline':
        return sorted.sort((a, b) => a.airline.localeCompare(b.airline));
      default:
        return sorted;
    }
  };

  // Helper function to parse duration string like "7h 0m" or "12h 0m"
  const parseDuration = (duration) => {
    const parts = duration.split(' ');
    const hours = parseInt(parts[0].replace('h', '')) || 0;
    const minutes = parseInt(parts[1]?.replace('m', '')) || 0;
    return hours * 60 + minutes; // Convert to total minutes
  };

  // Helper function to convert 12-hour time to 24-hour for sorting
  const convertTo24Hour = (time12h) => {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') {
      hours = '00';
    }
    if (modifier === 'PM') {
      hours = parseInt(hours, 10) + 12;
    }
    return `${hours.toString().padStart(2, '0')}:${minutes}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFlightSelect = (flight) => {
    if (!currentUser) {
      alert('Please log in to book flights');
      navigate('/login');
      return;
    }
    
    setSelectedFlight(flight);
    setBookingForm({
      passengerDetails: Array(searchForm.passengers).fill().map(() => ({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        passportNumber: '',
        nationality: ''
      })),
      specialRequests: ''
    });
    setShowBookingModal(true);
  };

  const handleBookingInputChange = (index, field, value) => {
    const updatedPassengers = [...bookingForm.passengerDetails];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value
    };
    setBookingForm(prev => ({
      ...prev,
      passengerDetails: updatedPassengers
    }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    if (!currentUser) {
      alert('Please log in to book flights');
      return;
    }

    try {
      navigate('/bookings', { 
        state: { 
          selectedFlight,
          passengerDetails: bookingForm.passengerDetails,
          specialRequests: bookingForm.specialRequests,
          searchForm
        }
      });
      setShowBookingModal(false);
    } catch (error) {
      console.error('Error processing booking:', error);
      alert('Failed to process booking. Please try again.');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getCabinClassColor = (cabinClass) => {
    switch (cabinClass) {
      case 'Economy':
        return 'linear-gradient(135deg, #10B981, #059669)';
      case 'Premium Economy':
        return 'linear-gradient(135deg, #0EA5E9, #0284C7)';
      case 'Business':
        return 'linear-gradient(135deg, #F59E0B, #D97706)';
      case 'First Class':
        return 'linear-gradient(135deg, #EF4444, #DC2626)';
      default:
        return 'linear-gradient(135deg, #6B7280, #4B5563)';
    }
  };

  const clearFilters = () => {
    setSearchForm({
      origin: "",
      destination: "",
      departureDate: "",
      returnDate: "",
      passengers: 1,
      cabinClass: "Economy"
    });
    setPriceRange({ min: 0, max: 2000 });
    setSelectedAirline('all');
    setSortBy('price');
    setFilteredFlights(flights);
  };

  // Apply filters whenever sorting changes
  useEffect(() => {
    if (flights.length > 0) {
      const results = sortFlights(filteredFlights, sortBy);
      setFilteredFlights(results);
    }
  }, [sortBy]);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          color: 'white'
        }}>
          <div 
            style={{
              width: '60px',
              height: '60px',
              border: '4px solid rgba(255,255,255,0.3)',
              borderTop: '4px solid white',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 1rem'
            }}
          />
          <p style={{ fontSize: '1.2rem', margin: 0 }}>Loading amazing flights...</p>
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `
          }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            margin: '0 0 1rem 0',
            textShadow: '0 4px 15px rgba(0,0,0,0.3)',
            background: 'linear-gradient(45deg, #fff, #e0e7ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            ✈️ Flight Search
          </h1>
          <p style={{
            fontSize: '1.3rem',
            margin: 0,
            opacity: 0.9,
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            Discover your next adventure with premium flight booking
          </p>
        </div>

        {error && (
          <div style={{
            background: 'linear-gradient(135deg, #dc3545, #c82333)',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '12px',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: '0 8px 32px rgba(220, 53, 69, 0.4)'
          }}>
            <span style={{ fontSize: '1.2rem' }}>⚠️</span>
            {error}
          </div>
        )}

        {/* Search Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '2.5rem',
          marginBottom: '2rem',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}>
          <form onSubmit={handleSearch}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#1f2937',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  From
                </label>
                <input
                  type="text"
                  name="origin"
                  placeholder="Origin city"
                  value={searchForm.origin}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    background: '#f9fafb',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.background = 'white';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.background = '#f9fafb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
              
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#1f2937',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  To
                </label>
                <input
                  type="text"
                  name="destination"
                  placeholder="Destination city"
                  value={searchForm.destination}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    background: '#f9fafb',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.background = 'white';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.background = '#f9fafb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#1f2937',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  Departure Date
                </label>
                <input
                  type="date"
                  name="departureDate"
                  value={searchForm.departureDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    background: '#f9fafb',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.background = 'white';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.background = '#f9fafb';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#1f2937',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  Passengers
                </label>
                <select
                  name="passengers"
                  value={searchForm.passengers}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    background: '#f9fafb',
                    boxSizing: 'border-box'
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '2rem',
              alignItems: 'center',
              marginBottom: '2rem',
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                fontWeight: '500',
                color: '#1f2937'
              }}>
                <input
                  type="radio"
                  name="tripType"
                  value="oneWay"
                  checked={tripType === 'oneWay'}
                  onChange={(e) => setTripType(e.target.value)}
                  style={{ cursor: 'pointer' }}
                />
                One Way
              </label>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                fontWeight: '500',
                color: '#1f2937'
              }}>
                <input
                  type="radio"
                  name="tripType"
                  value="roundTrip"
                  checked={tripType === 'roundTrip'}
                  onChange={(e) => setTripType(e.target.value)}
                  style={{ cursor: 'pointer' }}
                />
                Round Trip
              </label>
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.4)';
                }}
              >
                🔍 Search Flights
              </button>
              <button
                type="button"
                onClick={clearFilters}
                style={{
                  background: 'linear-gradient(135deg, #6b7280, #4b5563)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                ✕ Clear Filters
              </button>
            </div>
          </form>
        </div>

        {/* Filters Toggle */}
        <div style={{ marginBottom: '2rem' }}>
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              padding: '0.75rem 1.5rem',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              color: '#1f2937',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.9)';
            }}
          >
            🎛️ {showFilters ? 'Hide' : 'Show'} Advanced Filters
          </button>

          {showFilters && (
            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
              padding: '1.5rem',
              marginTop: '1rem',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem'
            }}>
              <div>
                <label style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.9rem' }}>Sort By:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    background: 'white',
                    marginTop: '0.5rem'
                  }}
                >
                  <option value="price">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                  <option value="duration">Duration</option>
                  <option value="departure">Departure Time</option>
                  <option value="airline">Airline</option>
                </select>
              </div>

              <div>
                <label style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.9rem' }}>Price Range:</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) || 0 }))}
                    style={{
                      padding: '0.5rem',
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      width: '80px',
                      textAlign: 'center'
                    }}
                  />
                  <span style={{ color: '#6b7280', fontWeight: '500' }}>-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) || 2000 }))}
                    style={{
                      padding: '0.5rem',
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      width: '80px',
                      textAlign: 'center'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.9rem' }}>Airline:</label>
                <select
                  value={selectedAirline}
                  onChange={(e) => setSelectedAirline(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    background: 'white',
                    marginTop: '0.5rem'
                  }}
                >
                  <option value="all">All Airlines</option>
                  {airlines.map(airline => (
                    <option key={airline} value={airline}>{airline}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '2px solid #f3f4f6'
          }}>
            <h3 style={{
              color: '#1f2937',
              margin: 0,
              fontSize: '1.8rem',
              fontWeight: '700'
            }}>
              ✈️ Available Flights ({filteredFlights.length})
            </h3>
            {filteredFlights.length > 0 && (
              <p style={{
                color: '#6b7280',
                margin: 0,
                fontSize: '1rem'
              }}>
                Showing {filteredFlights.length} amazing flights
              </p>
            )}
          </div>

          {filteredFlights.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem',
              color: '#6b7280'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✈️</div>
              <h4 style={{ color: '#1f2937', marginBottom: '0.5rem', fontSize: '1.5rem' }}>
                No flights found
              </h4>
              <p style={{ margin: 0, fontSize: '1.1rem' }}>
                Try adjusting your search criteria or dates
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gap: '1.5rem'
            }}>
              {filteredFlights.map((flight) => (
                <div
                  key={flight.id}
                  style={{
                    background: 'linear-gradient(135deg, #ffffff, #f8fafc)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                    border: '1px solid #e5e7eb',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.12)';
                  }}
                >
                  {/* Decorative gradient bar */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)'
                  }}></div>

                  {/* Flight Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid #f3f4f6'
                  }}>
                    <div>
                      <h4 style={{
                        color: '#1f2937',
                        margin: '0 0 0.25rem 0',
                        fontSize: '1.3rem',
                        fontWeight: '700'
                      }}>
                        {flight.airline}
                      </h4>
                      <span style={{
                        color: '#6b7280',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                      }}>
                        {flight.flightNumber}
                      </span>
                    </div>
                    <div style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      background: getCabinClassColor(flight.cabinClass),
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {flight.cabinClass}
                    </div>
                  </div>

                  {/* Flight Route */}
                  <div style={{
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem'
                    }}>
                      {/* Departure */}
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        flex: 1
                      }}>
                        <span style={{
                          fontSize: '1.8rem',
                          fontWeight: '700',
                          color: '#1f2937',
                          marginBottom: '0.25rem'
                        }}>
                          {flight.departureTime}
                        </span>
                        <span style={{
                          fontSize: '1.2rem',
                          fontWeight: '600',
                          color: '#1f2937',
                          marginBottom: '0.25rem'
                        }}>
                          {flight.origin}
                        </span>
                        <span style={{
                          fontSize: '0.9rem',
                          color: '#6b7280'
                        }}>
                          {flight.departureDate}
                        </span>
                      </div>
                      
                      {/* Route Line */}
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                        flex: 2,
                        position: 'relative'
                      }}>
                        <div style={{
                          position: 'absolute',
                          top: '50%',
                          left: '0',
                          right: '0',
                          height: '3px',
                          background: 'linear-gradient(135deg, #667eea, #764ba2)',
                          borderRadius: '2px',
                          zIndex: 1
                        }}></div>
                        <div style={{
                          fontSize: '1.8rem',
                          background: 'linear-gradient(135deg, #667eea, #764ba2)',
                          borderRadius: '50%',
                          padding: '0.5rem',
                          zIndex: 2,
                          position: 'relative'
                        }}>
                          ✈️
                        </div>
                        <span style={{
                          fontSize: '0.9rem',
                          color: '#6b7280',
                          fontWeight: '500',
                          background: 'white',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          zIndex: 2,
                          position: 'relative'
                        }}>
                          {flight.duration}
                        </span>
                      </div>
                      
                      {/* Arrival */}
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        flex: 1
                      }}>
                        <span style={{
                          fontSize: '1.8rem',
                          fontWeight: '700',
                          color: '#1f2937',
                          marginBottom: '0.25rem'
                        }}>
                          {flight.arrivalTime}
                        </span>
                        <span style={{
                          fontSize: '1.2rem',
                          fontWeight: '600',
                          color: '#1f2937',
                          marginBottom: '0.25rem'
                        }}>
                          {flight.destination}
                        </span>
                        <span style={{
                          fontSize: '0.9rem',
                          color: '#6b7280'
                        }}>
                          {flight.departureDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Flight Details */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                    gap: '1rem',
                    marginBottom: '1.5rem',
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                    borderRadius: '12px'
                  }}>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.25rem'
                    }}>
                      <span style={{
                        color: '#6b7280',
                        fontSize: '0.8rem',
                        fontWeight: '500'
                      }}>
                        Aircraft
                      </span>
                      <span style={{
                        color: '#1f2937',
                        fontWeight: '600',
                        fontSize: '0.9rem'
                      }}>
                        {flight.aircraft}
                      </span>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.25rem'
                    }}>
                      <span style={{
                        color: '#6b7280',
                        fontSize: '0.8rem',
                        fontWeight: '500'
                      }}>
                        Stops
                      </span>
                      <span style={{
                        color: '#1f2937',
                        fontWeight: '600',
                        fontSize: '0.9rem'
                      }}>
                        {flight.stops} {flight.stops === 1 ? 'stop' : 'stops'}
                      </span>
                    </div>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.25rem'
                    }}>
                      <span style={{
                        color: '#6b7280',
                        fontSize: '0.8rem',
                        fontWeight: '500'
                      }}>
                        Seats Available
                      </span>
                      <span style={{
                        color: '#1f2937',
                        fontWeight: '600',
                        fontSize: '0.9rem'
                      }}>
                        {flight.seatsAvailable}
                      </span>
                    </div>
                  </div>

                  {/* Flight Footer */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '1rem',
                    borderTop: '1px solid #f3f4f6'
                  }}>
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.25rem'
                    }}>
                      <span style={{
                        fontSize: '1.8rem',
                        fontWeight: '700',
                        color: '#059669'
                      }}>
                        {formatPrice(flight.price)}
                      </span>
                      <span style={{
                        fontSize: '0.8rem',
                        color: '#6b7280'
                      }}>
                        per passenger
                      </span>
                    </div>
                    <button
                      onClick={() => handleFlightSelect(flight)}
                      disabled={flight.seatsAvailable < searchForm.passengers}
                      style={{
                        background: flight.seatsAvailable < searchForm.passengers 
                          ? '#6b7280' 
                          : 'linear-gradient(135deg, #059669, #047857)',
                        color: 'white',
                        border: 'none',
                        padding: '1rem 2rem',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: flight.seatsAvailable < searchForm.passengers ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: flight.seatsAvailable < searchForm.passengers 
                          ? 'none' 
                          : '0 4px 15px rgba(5, 150, 105, 0.4)'
                      }}
                      onMouseEnter={(e) => {
                        if (flight.seatsAvailable >= searchForm.passengers) {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 8px 25px rgba(5, 150, 105, 0.5)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (flight.seatsAvailable >= searchForm.passengers) {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 15px rgba(5, 150, 105, 0.4)';
                        }
                      }}
                    >
                      {flight.seatsAvailable < searchForm.passengers ? '❌ Not Available' : '🎫 Book Now'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Booking Modal */}
        {showBookingModal && selectedFlight && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(10px)',
            padding: '1rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 25px 80px rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              {/* Modal Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.5rem',
                borderBottom: '1px solid #f3f4f6',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                borderRadius: '20px 20px 0 0'
              }}>
                <h3 style={{
                  margin: 0,
                  fontSize: '1.5rem',
                  fontWeight: '700'
                }}>
                  ✈️ Book Your Flight
                </h3>
                <button
                  onClick={() => setShowBookingModal(false)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: 'none',
                    fontSize: '1.5rem',
                    color: 'white',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  ✕
                </button>
              </div>
              
              {/* Flight Summary */}
              <div style={{
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                borderRadius: '12px',
                margin: '1.5rem',
                border: '1px solid #e5e7eb'
              }}>
                <h4 style={{
                  color: '#1f2937',
                  marginBottom: '1rem',
                  fontSize: '1.2rem',
                  fontWeight: '600'
                }}>
                  📋 Flight Summary
                </h4>
                
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  {[
                    { label: 'Flight', value: selectedFlight.flightNumber },
                    { label: 'Route', value: `${selectedFlight.origin} → ${selectedFlight.destination}` },
                    { label: 'Date', value: selectedFlight.departureDate },
                    { label: 'Time', value: `${selectedFlight.departureTime} - ${selectedFlight.arrivalTime}` },
                    { label: 'Price', value: formatPrice(selectedFlight.price), isPrice: true }
                  ].map((item, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.5rem 0',
                      borderBottom: index < 4 ? '1px solid #e5e7eb' : 'none'
                    }}>
                      <span style={{
                        color: '#6b7280',
                        fontSize: '0.9rem'
                      }}>
                        {item.label}:
                      </span>
                      <span style={{
                        color: item.isPrice ? '#059669' : '#1f2937',
                        fontWeight: item.isPrice ? '700' : '600',
                        fontSize: item.isPrice ? '1.1rem' : '0.9rem'
                      }}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Passenger Details Form */}
              <form onSubmit={handleBookingSubmit} style={{ padding: '1.5rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{
                    color: '#1f2937',
                    marginBottom: '1rem',
                    fontSize: '1.2rem',
                    fontWeight: '600'
                  }}>
                    👤 Passenger Details
                  </h4>
                  
                  {bookingForm.passengerDetails.map((passenger, index) => (
                    <div key={index} style={{
                      background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                      padding: '1rem',
                      borderRadius: '12px',
                      marginBottom: '1rem',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h5 style={{
                        color: '#1f2937',
                        marginBottom: '1rem',
                        fontSize: '1rem',
                        fontWeight: '600'
                      }}>
                        Passenger {index + 1}
                      </h5>
                      
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem'
                      }}>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#1f2937',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                          }}>
                            First Name *
                          </label>
                          <input
                            type="text"
                            value={passenger.firstName}
                            onChange={(e) => handleBookingInputChange(index, 'firstName', e.target.value)}
                            required
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #e5e7eb',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'all 0.3s ease',
                              background: 'white',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#1f2937',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                          }}>
                            Last Name *
                          </label>
                          <input
                            type="text"
                            value={passenger.lastName}
                            onChange={(e) => handleBookingInputChange(index, 'lastName', e.target.value)}
                            required
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #e5e7eb',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'all 0.3s ease',
                              background: 'white',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#1f2937',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                          }}>
                            Date of Birth *
                          </label>
                          <input
                            type="date"
                            value={passenger.dateOfBirth}
                            onChange={(e) => handleBookingInputChange(index, 'dateOfBirth', e.target.value)}
                            required
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #e5e7eb',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'all 0.3s ease',
                              background: 'white',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#1f2937',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                          }}>
                            Passport Number *
                          </label>
                          <input
                            type="text"
                            value={passenger.passportNumber}
                            onChange={(e) => handleBookingInputChange(index, 'passportNumber', e.target.value)}
                            required
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #e5e7eb',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'all 0.3s ease',
                              background: 'white',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        <div style={{ gridColumn: 'span 2' }}>
                          <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            color: '#1f2937',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                          }}>
                            Nationality *
                          </label>
                          <input
                            type="text"
                            value={passenger.nationality}
                            onChange={(e) => handleBookingInputChange(index, 'nationality', e.target.value)}
                            required
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              border: '2px solid #e5e7eb',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'all 0.3s ease',
                              background: 'white',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#1f2937',
                    fontWeight: '600',
                    fontSize: '0.9rem'
                  }}>
                    💬 Special Requests
                  </label>
                  <textarea
                    value={bookingForm.specialRequests}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, specialRequests: e.target.value }))}
                    placeholder="Any special requests or notes..."
                    rows="3"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease',
                      background: 'white',
                      boxSizing: 'border-box',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid #f3f4f6'
                }}>
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    style={{
                      background: '#6b7280',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#4b5563';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#6b7280';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #059669, #047857)',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 4px 15px rgba(5, 150, 105, 0.4)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(5, 150, 105, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(5, 150, 105, 0.4)';
                    }}
                  >
                    ✅ Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Flights;