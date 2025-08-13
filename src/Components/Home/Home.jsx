import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [stats, setStats] = useState({
    flights: 0,
    destinations: 0,
    customers: 0,
    countries: 0
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Change based on auth status
  const [isAdmin, setIsAdmin] = useState(false); // Change based on user role

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Animate stats on scroll
  useEffect(() => {
    const animateStats = () => {
      setStats({
        flights: 15000,
        destinations: 500,
        customers: 100000,
        countries: 120
      });
    };
    
    const timer = setTimeout(animateStats, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Navigation links
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Flights", href: "#flights" },
    { name: "Destinations", href: "#destinations" },
    { name: "Deals", href: "#deals" },
    { name: "My Bookings", href: "#bookings", requiresAuth: true },
    { name: "Admin", href: "#admin", requiresAdmin: true }
  ];

  const filteredLinks = navLinks.filter(link => {
    if (link.requiresAdmin && !isAdmin) return false;
    if (link.requiresAuth && !isLoggedIn) return false;
    return true;
  });

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Business Traveler",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      text: "SkyLink made my business trips so much easier. The booking process is seamless and their customer service is outstanding!"
    },
    {
      name: "Michael Chen",
      role: "Adventure Seeker",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      text: "Found amazing deals on flights to exotic destinations. SkyLink helped me explore the world without breaking the bank!"
    },
    {
      name: "Emma Rodriguez",
      role: "Family Traveler",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      text: "Planning family vacations has never been easier. SkyLink's family packages are perfect and their support team is always helpful."
    }
  ]

  const popularDestinations = [
    {
      name: "Paris, France",
      image: "https://images.unsplash.com/photo-1502602898535-0b7b0c8c8c8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80",
      price: "From $850",
      rating: 4.8
    },
    {
      name: "Tokyo, Japan",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80",
      price: "From $1200",
      rating: 4.7
    },
    {
      name: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80",
      price: "From $750",
      rating: 4.9
    },
    {
      name: "New York, USA",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80",
      price: "From $600",
      rating: 4.6
    }
  ]

  const features = [
    {
      icon: "🔍",
      title: "Smart Search",
      description: "Find the best flights with our intelligent search engine that compares prices across multiple airlines."
    },
    {
      icon: "🛡️",
      title: "Secure Booking",
      description: "Your personal and payment information is protected with industry-standard encryption."
    },
    {
      icon: "🕐",
      title: "24/7 Support",
      description: "Get help anytime with our round-the-clock customer service team."
    },
    {
      icon: "🎁",
      title: "Loyalty Rewards",
      description: "Earn points on every booking and redeem them for future travel discounts."
    },
    {
      icon: "📱",
      title: "Mobile App",
      description: "Book flights, check status, and manage your trips on the go with our mobile app."
    },
    {
      icon: "✈️",
      title: "Flight Alerts",
      description: "Get real-time updates on flight changes, delays, and gate information."
    }
  ]

  const handleSearchClick = () => {
    console.log('Navigate to flights page')
  }

  const handleDestinationClick = () => {
    console.log('Navigate to destinations page')
  }

  const handleLoginClick = () => {
    console.log('Navigate to login page')
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    console.log('Subscribe to newsletter')
  }

  // Embedded styles
  const styles = {
    home: {
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    hero: {
      position: 'relative',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      overflow: 'hidden',
      background: `linear-gradient(135deg, rgba(0, 51, 102, 0.8) 0%, rgba(0, 64, 128, 0.6) 100%), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem'
    },
    heroTitle: {
      fontSize: '4rem',
      fontWeight: '700',
      marginBottom: '1.5rem',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
      animation: 'fadeInUp 1s ease-out'
    },
    heroDescription: {
      fontSize: '1.3rem',
      marginBottom: '2.5rem',
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto',
      lineHeight: '1.6',
      opacity: '0.9'
    },
    heroButtons: {
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
      marginBottom: '4rem'
    },
    primaryBtn: {
      padding: '15px 30px',
      borderRadius: '50px',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      textDecoration: 'none',
      border: 'none',
      background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
      color: '#003366'
    },
    secondaryBtn: {
      padding: '15px 30px',
      borderRadius: '50px',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      textDecoration: 'none',
      background: 'transparent',
      color: 'white',
      border: '2px solid white'
    },
    heroStats: {
      display: 'flex',
      justifyContent: 'center',
      gap: '3rem',
      flexWrap: 'wrap'
    },
    statItem: {
      textAlign: 'center'
    },
    statNumber: {
      display: 'block',
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#ffd700',
      marginBottom: '0.5rem'
    },
    statLabel: {
      fontSize: '1rem',
      opacity: '0.8'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem'
    },
    section: {
      padding: '6rem 0'
    },
    sectionHeader: {
      textAlign: 'center',
      marginBottom: '4rem'
    },
    sectionTitle: {
      color: '#003366',
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    sectionDescription: {
      color: '#666',
      fontSize: '1.1rem',
      maxWidth: '600px',
      margin: '0 auto'
    },
    featuresSection: {
      padding: '6rem 0',
      background: '#f8f9fa'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem'
    },
    featureCard: {
      background: 'white',
      padding: '2.5rem',
      borderRadius: '15px',
      textAlign: 'center',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease'
    },
    featureIcon: {
      fontSize: '3rem',
      marginBottom: '1.5rem'
    },
    featureTitle: {
      color: '#003366',
      fontSize: '1.3rem',
      marginBottom: '1rem',
      fontWeight: '600'
    },
    featureDescription: {
      color: '#666',
      lineHeight: '1.6'
    },
    destinationsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '2rem',
      marginBottom: '3rem'
    },
    destinationCard: {
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    destinationImage: {
      position: 'relative',
      height: '200px',
      overflow: 'hidden'
    },
    destinationImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.3s ease'
    },
    destinationOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 51, 102, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0,
      transition: 'opacity 0.3s ease'
    },
    exploreBtn: {
      background: 'white',
      color: '#003366',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '25px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    destinationInfo: {
      padding: '1.5rem'
    },
    destinationName: {
      color: '#003366',
      fontSize: '1.2rem',
      marginBottom: '0.5rem',
      fontWeight: '600'
    },
    destinationMeta: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    price: {
      color: '#003366',
      fontWeight: '600',
      fontSize: '1.1rem'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
      color: '#ffd700',
      fontWeight: '600'
    },
    viewAllBtn: {
      background: 'linear-gradient(135deg, #003366 0%, #004080 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      borderRadius: '50px',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    statisticsSection: {
      padding: '6rem 0',
      background: 'linear-gradient(135deg, #003366 0%, #004080 100%)',
      color: 'white'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem'
    },
    statCard: {
      textAlign: 'center',
      padding: '2rem'
    },
    statIcon: {
      fontSize: '3rem',
      color: '#ffd700',
      marginBottom: '1.5rem'
    },
    statContent: {
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '0.5rem',
      color: '#ffd700'
    },
    statText: {
      fontSize: '1.1rem',
      opacity: '0.9'
    },
    testimonialsSection: {
      padding: '6rem 0',
      background: '#f8f9fa'
    },
    testimonialsContainer: {
      maxWidth: '800px',
      margin: '0 auto',
      textAlign: 'center'
    },
    testimonialCard: {
      background: 'white',
      padding: '3rem',
      borderRadius: '15px',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
      marginBottom: '2rem'
    },
    testimonialContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
    },
    testimonialImage: {
      flexShrink: 0
    },
    testimonialImg: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    testimonialText: {
      textAlign: 'left'
    },
    testimonialQuote: {
      fontSize: '1.1rem',
      lineHeight: '1.6',
      color: '#333',
      marginBottom: '1rem',
      fontStyle: 'italic'
    },
    testimonialAuthor: {
      color: '#003366',
      fontSize: '1.1rem',
      marginBottom: '0.25rem',
      fontWeight: '600'
    },
    testimonialRole: {
      color: '#666',
      fontSize: '0.9rem'
    },
    testimonialDots: {
      display: 'flex',
      justifyContent: 'center',
      gap: '0.5rem'
    },
    dot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      border: 'none',
      background: '#ccc',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    dotActive: {
      background: '#003366',
      transform: 'scale(1.2)'
    },
    ctaSection: {
      padding: '6rem 0',
      background: `linear-gradient(rgba(0, 51, 102, 0.9), rgba(0, 51, 102, 0.9)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      textAlign: 'center'
    },
    ctaTitle: {
      fontSize: '2.5rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    ctaDescription: {
      fontSize: '1.2rem',
      marginBottom: '2rem',
      opacity: '0.9'
    },
    ctaButtons: {
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    newsletterSection: {
      padding: '4rem 0',
      background: '#f8f9fa'
    },
    newsletterContent: {
      textAlign: 'center',
      maxWidth: '600px',
      margin: '0 auto'
    },
    newsletterTitle: {
      color: '#003366',
      fontSize: '2rem',
      marginBottom: '1rem',
      fontWeight: '700'
    },
    newsletterDescription: {
      color: '#666',
      marginBottom: '2rem'
    },
    newsletterDiv: {
      display: 'flex',
      gap: '1rem',
      maxWidth: '500px',
      margin: '0 auto'
    },
    newsletterInput: {
      flex: 1,
      padding: '15px',
      border: '2px solid #e1e5e9',
      borderRadius: '10px',
      fontSize: '1rem',
      transition: 'all 0.3s ease'
    },
    newsletterBtn: {
      background: 'linear-gradient(135deg, #003366 0%, #004080 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 25px',
      borderRadius: '10px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
     navbar: {
      backgroundColor: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    navbarContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: '64px'
    },
    navbarLogo: {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: '#003366',
      textDecoration: 'none'
    },
    desktopNav: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      '@media (max-width: 768px)': {
        display: 'none'
      }
    },
    navLink: {
      color: '#333',
      textDecoration: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '4px',
      transition: 'all 0.3s ease',
      ':hover': {
        color: '#003366',
        backgroundColor: '#f0f7ff'
      }
    },
    dropdownButton: {
      background: 'none',
      border: 'none',
      color: '#333',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
      cursor: 'pointer',
      padding: '0.5rem 1rem',
      borderRadius: '4px',
      transition: 'all 0.3s ease',
      ':hover': {
        color: '#003366',
        backgroundColor: '#f0f7ff'
      }
    },
    dropdownMenu: {
      position: 'absolute',
      right: 0,
      top: '100%',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      padding: '0.5rem 0',
      minWidth: '200px',
      zIndex: 10
    },
    dropdownLink: {
      display: 'block',
      padding: '0.5rem 1rem',
      color: '#333',
      textDecoration: 'none',
      transition: 'all 0.3s ease',
      ':hover': {
        backgroundColor: '#f0f7ff',
        color: '#003366'
      }
    },
    authButton: {
      padding: '0.5rem 1rem',
      borderRadius: '4px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textDecoration: 'none'
    },
    primaryButton: {
      backgroundColor: '#003366',
      color: 'white',
      ':hover': {
        backgroundColor: '#004080'
      }
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      color: '#003366',
      border: '1px solid #003366',
      ':hover': {
        backgroundColor: '#f0f7ff'
      }
    },
    mobileMenuButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      color: '#333',
      cursor: 'pointer',
      '@media (max-width: 768px)': {
        display: 'block'
      }
    },
    mobileMenu: {
      position: 'fixed',
      top: '64px',
      left: 0,
      right: 0,
      backgroundColor: 'white',
      padding: '1rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      zIndex: 999
    },
    mobileLink: {
      display: 'block',
      padding: '0.75rem 0',
      color: '#333',
      textDecoration: 'none',
      borderBottom: '1px solid #eee'
    },
    mobileAuthButtons: {
      display: 'flex',
      gap: '0.5rem',
      marginTop: '1rem'
    }
  

  }

  // Apply hover effects
  const [hoveredCard, setHoveredCard] = useState(null)
  const [hoveredDestination, setHoveredDestination] = useState(null)

  return (
    <div style={styles.home}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <div>
            <h1 style={styles.heroTitle}>Discover the World with SkyLink</h1>
            <p style={styles.heroDescription}>
              Your premier destination for affordable flights, exclusive deals, and unforgettable travel experiences. Book with confidence and explore the world.
            </p>
            <div style={styles.heroButtons}>
              <button style={styles.primaryBtn} onClick={handleSearchClick}>
                <span>🔍</span>
                Search Flights
              </button>
              <button style={styles.secondaryBtn} onClick={handleDestinationClick}>
                <span>📍</span>
                Explore Destinations
              </button>
            </div>
          </div>
          <div style={styles.heroStats}>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{stats.flights.toLocaleString()}+</span>
              <span style={styles.statLabel}>Flights Daily</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{stats.destinations}+</span>
              <span style={styles.statLabel}>Destinations</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{stats.customers.toLocaleString()}+</span>
              <span style={styles.statLabel}>Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Why Choose SkyLink?</h2>
            <p style={styles.sectionDescription}>Experience the difference with our comprehensive travel services</p>
          </div>
          <div style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div 
                key={index} 
                style={{
                  ...styles.featureCard,
                  transform: hoveredCard === index ? 'translateY(-5px)' : 'translateY(0)',
                  boxShadow: hoveredCard === index ? '0 10px 30px rgba(0, 0, 0, 0.15)' : '0 5px 20px rgba(0, 0, 0, 0.1)'
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.featureIcon}>
                  {feature.icon}
                </div>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Popular Destinations</h2>
            <p style={styles.sectionDescription}>Explore our most sought-after travel destinations</p>
          </div>
          <div style={styles.destinationsGrid}>
            {popularDestinations.map((destination, index) => (
              <div 
                key={index} 
                style={{
                  ...styles.destinationCard,
                  transform: hoveredDestination === index ? 'translateY(-5px)' : 'translateY(0)',
                  boxShadow: hoveredDestination === index ? '0 10px 30px rgba(0, 0, 0, 0.15)' : '0 5px 20px rgba(0, 0, 0, 0.1)'
                }}
                onMouseEnter={() => setHoveredDestination(index)}
                onMouseLeave={() => setHoveredDestination(null)}
              >
                <div style={styles.destinationImage}>
                  <img 
                    src={destination.image} 
                    alt={destination.name} 
                    style={{
                      ...styles.destinationImg,
                      transform: hoveredDestination === index ? 'scale(1.05)' : 'scale(1)'
                    }} 
                  />
                  <div 
                    style={{
                      ...styles.destinationOverlay,
                      opacity: hoveredDestination === index ? 1 : 0
                    }}
                  >
                    <button style={styles.exploreBtn}>Explore</button>
                  </div>
                </div>
                <div style={styles.destinationInfo}>
                  <h3 style={styles.destinationName}>{destination.name}</h3>
                  <div style={styles.destinationMeta}>
                    <span style={styles.price}>{destination.price}</span>
                    <div style={styles.rating}>
                      <span>⭐</span>
                      <span>{destination.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign: 'center'}}>
            <button style={styles.viewAllBtn} onClick={handleDestinationClick}>
              View All Destinations
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section style={styles.statisticsSection}>
        <div style={styles.container}>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>✈️</div>
              <div>
                <h3 style={styles.statContent}>{stats.flights.toLocaleString()}+</h3>
                <p style={styles.statText}>Flights Booked</p>
              </div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>🌍</div>
              <div>
                <h3 style={styles.statContent}>{stats.countries}+</h3>
                <p style={styles.statText}>Countries Served</p>
              </div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>👥</div>
              <div>
                <h3 style={styles.statContent}>{stats.customers.toLocaleString()}+</h3>
                <p style={styles.statText}>Satisfied Customers</p>
              </div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>🏆</div>
              <div>
                <h3 style={styles.statContent}>15+</h3>
                <p style={styles.statText}>Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={styles.testimonialsSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>What Our Customers Say</h2>
            <p style={styles.sectionDescription}>Real experiences from real travelers</p>
          </div>
          <div style={styles.testimonialsContainer}>
            <div style={styles.testimonialCard}>
              <div style={styles.testimonialContent}>
                <div style={styles.testimonialImage}>
                  <img src={testimonials[currentTestimonial].image} alt={testimonials[currentTestimonial].name} style={styles.testimonialImg} />
                </div>
                <div style={styles.testimonialText}>
                  <p style={styles.testimonialQuote}>"{testimonials[currentTestimonial].text}"</p>
                  <div>
                    <h4 style={styles.testimonialAuthor}>{testimonials[currentTestimonial].name}</h4>
                    <span style={styles.testimonialRole}>{testimonials[currentTestimonial].role}</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={styles.testimonialDots}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  style={{
                    ...styles.dot,
                    ...(index === currentTestimonial ? styles.dotActive : {})
                  }}
                  onClick={() => setCurrentTestimonial(index)}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <div>
            <h2 style={styles.ctaTitle}>Ready to Start Your Journey?</h2>
            <p style={styles.ctaDescription}>Join thousands of travelers who trust SkyLink for their adventures</p>
            <div style={styles.ctaButtons}>
              <button style={styles.primaryBtn} onClick={handleLoginClick}>
                <span>👤</span>
                Sign Up Now
              </button>
              <button style={styles.secondaryBtn} onClick={handleSearchClick}>
                <span>🔍</span>
                Browse Flights
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={styles.newsletterSection}>
        <div style={styles.container}>
          <div style={styles.newsletterContent}>
            <h3 style={styles.newsletterTitle}>Stay Updated</h3>
            <p style={styles.newsletterDescription}>Get the latest deals and travel inspiration delivered to your inbox</p>
            <div style={styles.newsletterDiv}>
              <input 
                type="email" 
                placeholder="Enter your email address"
                style={styles.newsletterInput}
              />
              <button onClick={handleSubscribe} style={styles.newsletterBtn}>
                <span>📧</span>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home