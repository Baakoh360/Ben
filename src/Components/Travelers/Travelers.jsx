import React, { useState } from 'react';

const ModernTravelDestinations = () => {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [bookingForm, setBookingForm] = useState({
    startDate: '',
    endDate: '',
    travelers: 1,
    accommodation: 'hotel'
  });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  // Mock destination data
  const destinations = [
    {
      id: 1,
      name: 'Paris, France',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898535-0b7b0c8c8c8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      description: 'The City of Light offers iconic landmarks, world-class cuisine, and romantic atmosphere.',
      highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Champs-Élysées'],
      bestTime: 'April to October',
      avgPrice: 1200,
      rating: 4.8,
      reviews: 1247,
      category: 'City Break'
    },
    {
      id: 2,
      name: 'Bali, Indonesia',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      description: 'Tropical paradise with stunning beaches, ancient temples, and vibrant culture.',
      highlights: ['Ubud Sacred Monkey Forest', 'Tanah Lot Temple', 'Rice Terraces', 'Beach Clubs'],
      bestTime: 'May to September',
      avgPrice: 800,
      rating: 4.9,
      reviews: 2156,
      category: 'Beach & Culture'
    },
    {
      id: 3,
      name: 'Tokyo, Japan',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      description: 'A fascinating blend of ultramodern and traditional, offering endless discoveries.',
      highlights: ['Shibuya Crossing', 'Senso-ji Temple', 'Tokyo Skytree', 'Tsukiji Market'],
      bestTime: 'March to May & September to November',
      avgPrice: 1500,
      rating: 4.7,
      reviews: 1893,
      category: 'City Break'
    },
    {
      id: 4,
      name: 'Santorini, Greece',
      country: 'Greece',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      description: 'Stunning volcanic island with white-washed buildings and breathtaking sunsets.',
      highlights: ['Oia Sunset', 'Red Beach', 'Ancient Thera', 'Wine Tasting'],
      bestTime: 'June to September',
      avgPrice: 1100,
      rating: 4.9,
      reviews: 1678,
      category: 'Island Escape'
    },
    {
      id: 5,
      name: 'New York City, USA',
      country: 'United States',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      description: 'The Big Apple offers world-famous attractions, diverse culture, and endless entertainment.',
      highlights: ['Times Square', 'Central Park', 'Statue of Liberty', 'Broadway Shows'],
      bestTime: 'April to June & September to November',
      avgPrice: 1400,
      rating: 4.6,
      reviews: 2341,
      category: 'City Break'
    },
    {
      id: 6,
      name: 'Machu Picchu, Peru',
      country: 'Peru',
      image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      description: 'Ancient Incan citadel set high in the Andes Mountains, a UNESCO World Heritage site.',
      highlights: ['Inca Trail', 'Sacred Valley', 'Cusco City', 'Rainbow Mountain'],
      bestTime: 'April to October',
      avgPrice: 900,
      rating: 4.8,
      reviews: 892,
      category: 'Adventure'
    }
  ];

  const categories = ['All', 'City Break', 'Beach & Culture', 'Island Escape', 'Adventure'];

  const filteredDestinations = selectedCategory === 'All' 
    ? destinations 
    : destinations.filter(dest => dest.category === selectedCategory);

  const handleDestinationClick = (destination) => {
    setSelectedDestination(destination);
    setShowBooking(true);
  };

  const handleBookingFormChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    alert(`Trip to ${selectedDestination.name} booked successfully! You will receive a confirmation email shortly.`);
    setShowBooking(false);
    setSelectedDestination(null);
    setBookingForm({
      startDate: '',
      endDate: '',
      travelers: 1,
      accommodation: 'hotel'
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} style={{ color: '#FFD700', fontSize: '16px' }}>★</span>
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <span key="half" style={{ color: '#FFD700', fontSize: '16px' }}>☆</span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} style={{ color: '#E5E7EB', fontSize: '16px' }}>★</span>
      );
    }

    return stars;
  };

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  const heroStyle = {
    height: '70vh',
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: 'white',
    position: 'relative'
  };

  const heroContentStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '3rem 2rem',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    maxWidth: '800px',
    width: '90%'
  };

  const mainContentStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '4rem 2rem'
  };

  const categoryFilterStyle = {
    textAlign: 'center',
    marginBottom: '4rem'
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: '700',
    marginBottom: '2rem',
    color: '#1e293b',
    textAlign: 'center'
  };

  const filterButtonsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '2rem'
  };

  const getFilterButtonStyle = (category) => ({
    background: selectedCategory === category 
      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
      : 'rgba(255, 255, 255, 0.9)',
    color: selectedCategory === category ? 'white' : '#374151',
    border: 'none',
    padding: '12px 28px',
    borderRadius: '50px',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    transform: selectedCategory === category ? 'translateY(-2px)' : 'none',
    boxShadow: selectedCategory === category 
      ? '0 10px 25px rgba(102, 126, 234, 0.3)' 
      : '0 4px 15px rgba(0, 0, 0, 0.1)'
  });

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2.5rem',
    marginBottom: '5rem'
  };

  const getCardStyle = (id) => ({
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: hoveredCard === id 
      ? '0 30px 60px rgba(0, 0, 0, 0.2)' 
      : '0 20px 40px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.4s ease',
    cursor: 'pointer',
    transform: hoveredCard === id ? 'translateY(-8px) scale(1.02)' : 'none',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  });

  const imageContainerStyle = {
    position: 'relative',
    height: '280px',
    overflow: 'hidden'
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.6s ease'
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '1.5rem',
    opacity: hoveredCard ? 1 : 0,
    transition: 'opacity 0.3s ease'
  };

  const categoryBadgeStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    color: '#1e293b',
    padding: '8px 16px',
    borderRadius: '25px',
    fontSize: '0.85rem',
    fontWeight: '600',
    alignSelf: 'flex-start'
  };

  const exploreButtonStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '25px',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    alignSelf: 'center'
  };

  const cardContentStyle = {
    padding: '2rem'
  };

  const cardHeaderStyle = {
    marginBottom: '1.5rem'
  };

  const destinationNameStyle = {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.5rem'
  };

  const descriptionStyle = {
    color: '#64748b',
    fontSize: '0.95rem',
    lineHeight: 1.6
  };

  const highlightsStyle = {
    marginBottom: '1.5rem'
  };

  const highlightsTitleStyle = {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.75rem'
  };

  const highlightsContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem'
  };

  const highlightTagStyle = {
    background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
    color: '#475569',
    padding: '4px 12px',
    borderRadius: '15px',
    fontSize: '0.8rem',
    fontWeight: '500'
  };

  const metaStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    padding: '1rem 0',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0'
  };

  const ratingStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem'
  };

  const ratingTextStyle = {
    color: '#64748b',
    fontSize: '0.85rem'
  };

  const priceStyle = {
    textAlign: 'right'
  };

  const priceLabelStyle = {
    color: '#64748b',
    fontSize: '0.8rem',
    marginBottom: '0.25rem'
  };

  const priceAmountStyle = {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#1e293b'
  };

  const footerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const bestTimeStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#64748b',
    fontSize: '0.9rem'
  };

  const bookButtonStyle = {
    background: 'linear-gradient(135deg, #1e293b 0%, #374151 100%)',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '12px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const featuresStyle = {
    textAlign: 'center',
    marginTop: '5rem'
  };

  const featuresTitleStyle = {
    fontSize: '2.8rem',
    fontWeight: '700',
    marginBottom: '3rem',
    color: '#1e293b'
  };

  const featuresGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem'
  };

  const getFeatureCardStyle = (index) => ({
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: '2.5rem 2rem',
    borderRadius: '20px',
    boxShadow: hoveredCard === `feature-${index}` 
      ? '0 25px 50px rgba(0, 0, 0, 0.15)' 
      : '0 15px 30px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    transform: hoveredCard === `feature-${index}` ? 'translateY(-8px)' : 'none',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  });

  const featureIconStyle = {
    fontSize: '3rem',
    marginBottom: '1.5rem'
  };

  const featureTitleStyle = {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '1rem'
  };

  const featureDescStyle = {
    color: '#64748b',
    lineHeight: 1.6
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '2rem'
  };

  const modalContentStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '24px',
    padding: '2.5rem',
    maxWidth: '700px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.3)'
  };

  const modalHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    paddingBottom: '1.5rem',
    borderBottom: '2px solid #e2e8f0'
  };

  const modalTitleStyle = {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: 0
  };

  const closeButtonStyle = {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    padding: '0.5rem',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    color: '#64748b'
  };

  const summaryStyle = {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '2rem',
    padding: '1.5rem',
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
    borderRadius: '16px',
    border: '1px solid #e2e8f0'
  };

  const summaryImageStyle = {
    width: '120px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '12px'
  };

  const summaryInfoStyle = {
    flex: 1
  };

  const summaryTitleStyle = {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.5rem'
  };

  const summaryDescStyle = {
    color: '#64748b',
    fontSize: '0.9rem',
    marginBottom: '1rem'
  };

  const summaryMetaStyle = {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  };

  const summaryMetaItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '0.8rem',
    color: '#64748b'
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  };

  const formRowStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem'
  };

  const formGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  };

  const labelStyle = {
    fontWeight: '600',
    color: '#374151',
    fontSize: '0.9rem'
  };

  const inputStyle = {
    padding: '12px 15px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    backgroundColor: 'rgba(255, 255, 255, 0.8)'
  };

  const actionsStyle = {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '1.5rem'
  };

  const cancelButtonStyle = {
    background: 'linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const submitButtonStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 32px',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const features = [
    { icon: '🛡️', title: 'Safe & Secure', desc: 'Your safety is our priority with 24/7 support and comprehensive travel insurance.' },
    { icon: '💰', title: 'Best Prices', desc: 'We guarantee the best prices with price match and exclusive member discounts.' },
    { icon: '❤️', title: 'Personalized Experience', desc: 'Tailored recommendations and custom itineraries based on your preferences.' },
    { icon: '🕒', title: '24/7 Support', desc: 'Round-the-clock customer support to assist you before, during, and after your trip.' }
  ];

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <div style={heroContentStyle}>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: '800',
            marginBottom: '1.5rem',
            color: 'white',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            Discover Amazing Destinations
          </h1>
          <p style={{
            fontSize: '1.4rem',
            opacity: 0.95,
            lineHeight: 1.6,
            fontWeight: '300'
          }}>
            Explore the world's most beautiful places and create unforgettable memories
          </p>
        </div>
      </div>

      <div style={mainContentStyle}>
        {/* Category Filter */}
        <div style={categoryFilterStyle}>
          <h2 style={titleStyle}>Popular Destinations</h2>
          <div style={filterButtonsStyle}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={getFilterButtonStyle(category)}
                onMouseEnter={() => setHoveredButton(category)}
                onMouseLeave={() => setHoveredButton(null)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div style={gridStyle}>
          {filteredDestinations.map(destination => (
            <div 
              key={destination.id}
              style={getCardStyle(destination.id)}
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image Section */}
              <div style={imageContainerStyle}>
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  style={imageStyle}
                />
                <div style={overlayStyle}>
                  <div style={categoryBadgeStyle}>
                    {destination.category}
                  </div>
                  <button 
                    onClick={() => handleDestinationClick(destination)}
                    style={exploreButtonStyle}
                  >
                    Explore Now
                  </button>
                </div>
              </div>

              {/* Content Section */}
              <div style={cardContentStyle}>
                <div style={cardHeaderStyle}>
                  <h3 style={destinationNameStyle}>
                    {destination.name}
                  </h3>
                  <p style={descriptionStyle}>
                    {destination.description}
                  </p>
                </div>

                {/* Highlights */}
                <div style={highlightsStyle}>
                  <h4 style={highlightsTitleStyle}>
                    Highlights:
                  </h4>
                  <div style={highlightsContainerStyle}>
                    {destination.highlights.slice(0, 3).map((highlight, index) => (
                      <span key={index} style={highlightTagStyle}>
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Rating and Price */}
                <div style={metaStyle}>
                  <div style={ratingStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      {renderStars(destination.rating)}
                    </div>
                    <span style={ratingTextStyle}>
                      {destination.rating} ({destination.reviews} reviews)
                    </span>
                  </div>
                  <div style={priceStyle}>
                    <div style={priceLabelStyle}>From</div>
                    <div style={priceAmountStyle}>${destination.avgPrice}</div>
                  </div>
                </div>

                {/* Footer */}
                <div style={footerStyle}>
                  <div style={bestTimeStyle}>
                    <span>📅</span>
                    <span>Best: {destination.bestTime}</span>
                  </div>
                  <button 
                    onClick={() => handleDestinationClick(destination)}
                    style={bookButtonStyle}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div style={featuresStyle}>
          <h2 style={featuresTitleStyle}>
            Why Choose SkyLink for Your Travels?
          </h2>
          <div style={featuresGridStyle}>
            {features.map((feature, index) => (
              <div 
                key={index}
                style={getFeatureCardStyle(index)}
                onMouseEnter={() => setHoveredCard(`feature-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={featureIconStyle}>
                  {feature.icon}
                </div>
                <h3 style={featureTitleStyle}>
                  {feature.title}
                </h3>
                <p style={featureDescStyle}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && selectedDestination && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <div style={modalHeaderStyle}>
              <h3 style={modalTitleStyle}>
                Book Your Trip to {selectedDestination.name}
              </h3>
              <button 
                onClick={() => setShowBooking(false)}
                style={closeButtonStyle}
              >
                ✕
              </button>
            </div>

            {/* Destination Summary */}
            <div style={summaryStyle}>
              <img 
                src={selectedDestination.image} 
                alt={selectedDestination.name}
                style={summaryImageStyle}
              />
              <div style={summaryInfoStyle}>
                <h4 style={summaryTitleStyle}>
                  {selectedDestination.name}, {selectedDestination.country}
                </h4>
                <p style={summaryDescStyle}>
                  {selectedDestination.description}
                </p>
                <div style={summaryMetaStyle}>
                  <span style={summaryMetaItemStyle}>
                    ⭐ {selectedDestination.rating}
                  </span>
                  <span style={summaryMetaItemStyle}>
                    📅 {selectedDestination.bestTime}
                  </span>
                  <span style={summaryMetaItemStyle}>
                    💰 From ${selectedDestination.avgPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleBooking} style={formStyle}>
              <div style={formRowStyle}>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={bookingForm.startDate}
                    onChange={handleBookingFormChange}
                    required
                    style={inputStyle}
                  />
                </div>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={bookingForm.endDate}
                    onChange={handleBookingFormChange}
                    required
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>Number of Travelers</label>
                  <select
                    name="travelers"
                    value={bookingForm.travelers}
                    onChange={handleBookingFormChange}
                    style={inputStyle}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>Accommodation Type</label>
                  <select
                    name="accommodation"
                    value={bookingForm.accommodation}
                    onChange={handleBookingFormChange}
                    style={inputStyle}
                  >
                    <option value="hotel">Hotel</option>
                    <option value="resort">Resort</option>
                    <option value="apartment">Apartment</option>
                    <option value="hostel">Hostel</option>
                  </select>
                </div>
              </div>

              <div style={actionsStyle}>
                <button 
                  type="button" 
                  onClick={() => setShowBooking(false)}
                  style={cancelButtonStyle}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={submitButtonStyle}
                >
                  Book Trip
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernTravelDestinations;