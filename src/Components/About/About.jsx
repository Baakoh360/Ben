import React, { useState } from 'react';

const About = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      lineHeight: '1.6'
    },
    innerContainer: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    hero: {
      textAlign: 'center',
      marginBottom: '4rem',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      padding: '3rem 2rem',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    mainTitle: {
      fontSize: '3.5rem',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: '0 0 1rem 0',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    },
    heroDescription: {
      fontSize: '1.2rem',
      color: '#64748b',
      maxWidth: '800px',
      margin: '0 auto',
      lineHeight: '1.7'
    },
    sectionsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
      gap: '2rem',
      marginBottom: '2rem'
    },
    sectionCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      transform: 'translateY(0)'
    },
    sectionCardHover: {
      transform: 'translateY(-8px)',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)'
    },
    sectionTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 1rem 0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    sectionText: {
      color: '#475569',
      fontSize: '1rem',
      margin: '0 0 1rem 0'
    },
    valuesList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    valueItem: {
      background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
      borderRadius: '12px',
      padding: '1rem',
      marginBottom: '0.75rem',
      border: '1px solid #e2e8f0',
      transition: 'all 0.3s ease'
    },
    valueItemHover: {
      background: 'linear-gradient(135deg, #e0f2fe, #e1f5fe)',
      borderColor: '#0284c7',
      transform: 'translateX(5px)'
    },
    valueTitle: {
      fontWeight: '700',
      color: '#0f172a',
      marginBottom: '0.25rem'
    },
    valueDescription: {
      color: '#475569',
      fontSize: '0.95rem',
      margin: 0
    },
    teamGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginTop: '1rem'
    },
    teamCard: {
      background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
      borderRadius: '16px',
      padding: '1.5rem',
      border: '1px solid #e2e8f0',
      transition: 'all 0.3s ease',
      textAlign: 'center'
    },
    teamCardHover: {
      background: 'linear-gradient(135deg, #ddd6fe, #e879f9)',
      borderColor: '#8b5cf6',
      transform: 'scale(1.02)'
    },
    teamAvatar: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem',
      color: 'white',
      margin: '0 auto 1rem auto',
      boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)'
    },
    teamName: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 0.25rem 0'
    },
    teamRole: {
      color: '#667eea',
      fontWeight: '600',
      fontSize: '0.9rem',
      margin: '0 0 0.5rem 0'
    },
    teamDescription: {
      color: '#475569',
      fontSize: '0.9rem',
      margin: 0
    },
    contactSection: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      marginTop: '2rem'
    },
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginTop: '1rem'
    },
    contactCard: {
      background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
      borderRadius: '12px',
      padding: '1.5rem',
      border: '1px solid #bbf7d0',
      textAlign: 'center',
      transition: 'all 0.3s ease'
    },
    contactCardHover: {
      background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
      transform: 'translateY(-3px)',
      boxShadow: '0 10px 25px rgba(34, 197, 94, 0.2)'
    },
    contactIcon: {
      fontSize: '2.5rem',
      marginBottom: '0.75rem',
      display: 'block'
    },
    contactLabel: {
      fontWeight: '700',
      color: '#166534',
      fontSize: '1rem',
      marginBottom: '0.5rem'
    },
    contactValue: {
      color: '#15803d',
      fontSize: '0.95rem',
      margin: 0
    },
    contactLink: {
      color: '#15803d',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    whyChooseGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1rem',
      marginTop: '1rem'
    },
    whyChooseCard: {
      background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
      borderRadius: '12px',
      padding: '1.5rem',
      border: '1px solid #fbbf24',
      transition: 'all 0.3s ease'
    },
    whyChooseCardHover: {
      background: 'linear-gradient(135deg, #fde68a, #fbbf24)',
      transform: 'scale(1.02)',
      boxShadow: '0 10px 25px rgba(251, 191, 36, 0.3)'
    },
    whyChooseIcon: {
      fontSize: '2rem',
      marginBottom: '0.75rem',
      display: 'block'
    },
    whyChooseTitle: {
      fontWeight: '700',
      color: '#92400e',
      fontSize: '1.1rem',
      marginBottom: '0.5rem'
    },
    whyChooseDescription: {
      color: '#a16207',
      fontSize: '0.9rem',
      margin: 0
    },
    fullWidthSection: {
      gridColumn: '1 / -1'
    }
  };

  const values = [
    {
      title: "Customer Focus",
      description: "We prioritize our customers' needs and strive to exceed their expectations. We're dedicated to providing exceptional customer service and ensuring that our customers have a hassle-free booking experience."
    },
    {
      title: "Integrity",
      description: "We operate with honesty, transparency, and fairness. We believe in building trust with our customers and partners through our actions and decisions."
    },
    {
      title: "Innovation",
      description: "We continuously innovate and improve to stay ahead of the industry. We're committed to leveraging the latest technology to enhance our booking platform and provide a better experience for our customers."
    },
    {
      title: "Teamwork",
      description: "We collaborate with our partners and stakeholders to achieve shared goals. We believe that teamwork is essential to delivering exceptional results and driving success."
    }
  ];

  const whyChooseUs = [
    {
      icon: "💰",
      title: "Competitive Prices",
      description: "We offer the best prices on flights, hotels, and package deals. Our competitive pricing ensures that you get the most value for your money."
    },
    {
      icon: "🌍",
      title: "Wide Network",
      description: "We partner with leading airlines and travel providers to offer a vast selection of routes and schedules. You can book flights to destinations around the world with confidence."
    },
    {
      icon: "📱",
      title: "Easy Booking",
      description: "Our user-friendly platform makes booking flights and hotels a breeze. You can search, book, and manage your reservations with ease."
    },
    {
      icon: "🎧",
      title: "Exceptional Support",
      description: "Our customer support team is always here to help. If you have any questions or need assistance, we're just a phone call or email away."
    }
  ];

  const teamMembers = [
    {
      name: "Bernard Kwarko",
      role: "CEO & Founder",
      description: "Bernard is the founder and CEO of SkyLink Airline Booking. He's a visionary leader with a passion for air travel and customer service.",
      avatar: "👨‍💼"
    },
    {
      name: "Jane Smith",
      role: "Chief Technology Officer",
      description: "Jane is our Chief Technology Officer. She's responsible for overseeing our technology platform and ensuring that we stay ahead of the industry.",
      avatar: "👩‍💻"
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.innerContainer}>
        {/* Hero Section */}
        <div style={styles.hero}>
          <h1 style={styles.mainTitle}>About SkyLink ✈️</h1>
          <p style={styles.heroDescription}>
            Welcome to SkyLink Airline Booking - your premier destination for booking flights, hotels, and package deals. 
            At SkyLink Airline Booking, we're passionate about making air travel easy, affordable, and enjoyable. 
            As a leading airline booking platform, we're committed to providing our customers with a seamless booking experience and exceptional customer service.
          </p>
        </div>

        {/* Main Sections Grid */}
        <div style={styles.sectionsGrid}>
          {/* Mission Section */}
          <div 
            style={{
              ...styles.sectionCard,
              ...(hoveredCard === 'mission' ? styles.sectionCardHover : {})
            }}
            onMouseEnter={() => setHoveredCard('mission')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <h2 style={styles.sectionTitle}>
              🎯 Our Mission
            </h2>
            <p style={styles.sectionText}>
              Our mission is to become the most trusted and preferred airline booking platform, delivering outstanding value to our customers, partners, and stakeholders. We strive to make air travel accessible to everyone, while providing a personalized and user-friendly booking experience.
            </p>
          </div>

          {/* Story Section */}
          <div 
            style={{
              ...styles.sectionCard,
              ...(hoveredCard === 'story' ? styles.sectionCardHover : {})
            }}
            onMouseEnter={() => setHoveredCard('story')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <h2 style={styles.sectionTitle}>
              📖 Our Story
            </h2>
            <p style={styles.sectionText}>
              Founded in 2010, SkyLink Airline Booking has grown to become one of the most reputable airline booking platforms in the industry. Our journey is built on a passion for air travel and a commitment to customer satisfaction. We've expanded our services to include booking flights, hotels, and package deals, and we've established partnerships with leading airlines and travel providers.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div 
          style={{
            ...styles.sectionCard,
            ...styles.fullWidthSection,
            ...(hoveredCard === 'values' ? styles.sectionCardHover : {})
          }}
          onMouseEnter={() => setHoveredCard('values')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <h2 style={styles.sectionTitle}>
            💎 Our Values
          </h2>
          <div style={styles.valuesList}>
            {values.map((value, index) => (
              <div 
                key={index}
                style={{
                  ...styles.valueItem,
                  ...(hoveredCard === `value-${index}` ? styles.valueItemHover : {})
                }}
                onMouseEnter={() => setHoveredCard(`value-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.valueTitle}>{value.title}:</div>
                <div style={styles.valueDescription}>{value.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div 
          style={{
            ...styles.sectionCard,
            ...styles.fullWidthSection,
            ...(hoveredCard === 'why' ? styles.sectionCardHover : {})
          }}
          onMouseEnter={() => setHoveredCard('why')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <h2 style={styles.sectionTitle}>
            🌟 Why Choose Us
          </h2>
          <div style={styles.whyChooseGrid}>
            {whyChooseUs.map((item, index) => (
              <div 
                key={index}
                style={{
                  ...styles.whyChooseCard,
                  ...(hoveredCard === `why-${index}` ? styles.whyChooseCardHover : {})
                }}
                onMouseEnter={() => setHoveredCard(`why-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.whyChooseIcon}>{item.icon}</div>
                <div style={styles.whyChooseTitle}>{item.title}</div>
                <div style={styles.whyChooseDescription}>{item.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div 
          style={{
            ...styles.sectionCard,
            ...styles.fullWidthSection,
            ...(hoveredCard === 'team' ? styles.sectionCardHover : {})
          }}
          onMouseEnter={() => setHoveredCard('team')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <h2 style={styles.sectionTitle}>
            👥 Meet Our Team
          </h2>
          <div style={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                style={{
                  ...styles.teamCard,
                  ...(hoveredCard === `team-${index}` ? styles.teamCardHover : {})
                }}
                onMouseEnter={() => setHoveredCard(`team-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.teamAvatar}>{member.avatar}</div>
                <div style={styles.teamName}>{member.name}</div>
                <div style={styles.teamRole}>{member.role}</div>
                <div style={styles.teamDescription}>{member.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div style={styles.contactSection}>
          <h2 style={styles.sectionTitle}>
            📞 Contact Us
          </h2>
          <div style={styles.contactGrid}>
            <div 
              style={{
                ...styles.contactCard,
                ...(hoveredCard === 'email' ? styles.contactCardHover : {})
              }}
              onMouseEnter={() => setHoveredCard('email')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.contactIcon}>📧</div>
              <div style={styles.contactLabel}>Email</div>
              <div style={styles.contactValue}>
                <a 
                  href="mailto:support@skylinkairline.com" 
                  style={styles.contactLink}
                >
                  support@skylinkairline.com
                </a>
              </div>
            </div>

            <div 
              style={{
                ...styles.contactCard,
                ...(hoveredCard === 'phone' ? styles.contactCardHover : {})
              }}
              onMouseEnter={() => setHoveredCard('phone')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.contactIcon}>📱</div>
              <div style={styles.contactLabel}>Phone</div>
              <div style={styles.contactValue}>+233 553 733 025 (Ghana)</div>
            </div>

            <div 
              style={{
                ...styles.contactCard,
                ...(hoveredCard === 'address' ? styles.contactCardHover : {})
              }}
              onMouseEnter={() => setHoveredCard('address')}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.contactIcon}>📍</div>
              <div style={styles.contactLabel}>Address</div>
              <div style={styles.contactValue}>SkyLink Airline Booking<br />Kumasi, Ghana</div>
            </div>
          </div>
          
          <div style={{
            textAlign: 'center',
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)',
            borderRadius: '12px',
            border: '1px solid #0ea5e9'
          }}>
            <p style={{
              color: '#0369a1',
              fontWeight: '600',
              fontSize: '1.1rem',
              margin: 0
            }}>
              We're always here to help and look forward to serving you! ✈️
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;