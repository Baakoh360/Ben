import React, { useState, useEffect } from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSocialClick = (platform) => {
    const urls = {
      facebook: 'https://www.facebook.com/skylink',
      twitter: 'https://twitter.com/skylink',
      instagram: 'https://www.instagram.com/skylink'
    };
    
    if (urls[platform]) {
      window.open(urls[platform], '_blank', 'noopener,noreferrer');
    }
  };

  const footerStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
    backgroundSize: '400% 400%',
    color: 'white',
    padding: 0,
    marginTop: 'auto',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    position: 'relative',
    overflow: 'hidden',
    animation: 'gradientShift 8s ease infinite',
    transform: isVisible ? 'translateY(0)' : 'translateY(100px)',
    opacity: isVisible ? 1 : 0,
    transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  };

  const floatingElementsStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    overflow: 'hidden'
  };

  const footerContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 20px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '40px',
    position: 'relative',
    zIndex: 2
  };

  const sectionStyle = {
    transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
    opacity: isVisible ? 1 : 0,
    transition: 'all 1s ease',
    animation: 'float 6s ease-in-out infinite'
  };

  const sectionTitleStyle = {
    color: '#fff',
    fontSize: '2rem',
    marginBottom: '20px',
    fontWeight: '700',
    background: 'linear-gradient(45deg, #fff, #f0f8ff, #e6e6fa)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '0 0 20px rgba(255,255,255,0.3)',
    animation: 'glow 3s ease-in-out infinite alternate'
  };

  const sectionSubtitleStyle = {
    color: '#fff',
    fontSize: '1.4rem',
    marginBottom: '20px',
    fontWeight: '600',
    background: 'linear-gradient(45deg, #fff, #f8f8ff)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  };

  const paragraphStyle = {
    color: 'rgba(255,255,255,0.9)',
    lineHeight: '1.7',
    marginBottom: '25px',
    fontSize: '1.1rem'
  };

  const listStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0
  };

  const listItemStyle = {
    marginBottom: '12px',
    transform: 'translateX(0)',
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  };

  const linkStyle = {
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    fontSize: '1.05rem',
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    display: 'inline-block',
    position: 'relative',
    padding: '5px 0'
  };

  const socialLinksStyle = {
    display: 'flex',
    gap: '20px',
    marginTop: '25px',
    justifyContent: 'flex-start',
    animation: 'socialBounce 4s ease-in-out infinite'
  };

  const socialBtnBaseStyle = {
    width: '55px',
    height: '55px',
    border: 'none',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22px',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
    animation: 'pulse 3s ease-in-out infinite'
  };

  const facebookStyle = {
    ...socialBtnBaseStyle,
    background: 'linear-gradient(135deg, #4267B2, #6fa8dc, #4285f4)'
  };

  const twitterStyle = {
    ...socialBtnBaseStyle,
    background: 'linear-gradient(135deg, #1DA1F2, #4fc3f7, #29b6f6)'
  };

  const instagramStyle = {
    ...socialBtnBaseStyle,
    background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)'
  };

  const contactInfoStyle = {
    marginBottom: '15px',
    color: 'rgba(255,255,255,0.9)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '1.05rem',
    transition: 'all 0.3s ease'
  };

  const iconStyle = {
    fontSize: '18px',
    filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.3))'
  };

  const footerBottomStyle = {
    background: 'rgba(0, 0, 0, 0.3)',
    padding: '25px 0',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    position: 'relative',
    zIndex: 2
  };

  const footerBottomContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px'
  };

  const footerBottomLinksStyle = {
    display: 'flex',
    gap: '25px',
    flexWrap: 'wrap'
  };

  const bottomLinkStyle = {
    color: 'rgba(255,255,255,0.8)',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    position: 'relative'
  };

  // Create floating particles
  const particles = Array.from({ length: 15 }, (_, i) => (
    <div
      key={i}
      style={{
        position: 'absolute',
        width: Math.random() * 10 + 5 + 'px',
        height: Math.random() * 10 + 5 + 'px',
        background: `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1})`,
        borderRadius: '50%',
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        animation: `float ${Math.random() * 10 + 15}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 5}s`
      }}
    />
  ));

  return (
    <>
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes glow {
            0% { text-shadow: 0 0 20px rgba(255,255,255,0.3), 0 0 30px rgba(255,255,255,0.2); }
            100% { text-shadow: 0 0 30px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.4); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); box-shadow: 0 8px 25px rgba(0,0,0,0.2); }
            50% { transform: scale(1.05); box-shadow: 0 12px 35px rgba(0,0,0,0.3); }
          }
          
          @keyframes socialBounce {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-3px); }
            50% { transform: translateY(0); }
            75% { transform: translateY(-1px); }
          }
          
          @keyframes ripple {
            0% { transform: scale(0); opacity: 1; }
            100% { transform: scale(4); opacity: 0; }
          }
        `}
      </style>
      <footer style={footerStyle}>
        <div style={floatingElementsStyle}>
          {particles}
        </div>
        
        <div style={footerContentStyle}>
          <div style={{...sectionStyle, animationDelay: '0.1s'}}>
            <h3 style={sectionTitleStyle}>✈️ SkyLink</h3>
            <p style={paragraphStyle}>
              Your trusted partner for seamless travel experiences. Discover the world with confidence and comfort through our premium aviation services.
            </p>
            <div style={socialLinksStyle}>
              <button 
                style={facebookStyle}
                onClick={() => handleSocialClick('facebook')}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-8px) scale(1.1)';
                  e.target.style.boxShadow = '0 15px 40px rgba(66, 103, 178, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
                }}
                aria-label="Visit our Facebook page"
              >
                📘
              </button>
              <button 
                style={twitterStyle}
                onClick={() => handleSocialClick('twitter')}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-8px) scale(1.1)';
                  e.target.style.boxShadow = '0 15px 40px rgba(29, 161, 242, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
                }}
                aria-label="Visit our Twitter page"
              >
                🐦
              </button>
              <button 
                style={instagramStyle}
                onClick={() => handleSocialClick('instagram')}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-8px) scale(1.1)';
                  e.target.style.boxShadow = '0 15px 40px rgba(220, 39, 67, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
                }}
                aria-label="Visit our Instagram page"
              >
                📷
              </button>
            </div>
          </div>

          <div style={{...sectionStyle, animationDelay: '0.2s'}}>
            <h4 style={sectionSubtitleStyle}>💡 Support</h4>
            <ul style={listStyle}>
              {['Contact Us', 'Help Center', 'Newsletter', 'My Account', 'Lounge'].map((item, index) => (
                <li key={item} style={{...listItemStyle, animationDelay: `${index * 0.1 + 0.2}s`}}>
                  <a 
                    href={`/${item.toLowerCase().replace(' ', '')}`}
                    style={linkStyle}
                    onMouseOver={(e) => {
                      e.target.style.color = '#ff6b6b';
                      e.target.style.transform = 'translateX(10px) scale(1.05)';
                      e.target.style.textShadow = '0 0 10px rgba(255, 107, 107, 0.5)';
                      e.target.parentElement.style.transform = 'translateX(5px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.9)';
                      e.target.style.transform = 'translateX(0) scale(1)';
                      e.target.style.textShadow = 'none';
                      e.target.parentElement.style.transform = 'translateX(0)';
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div style={{...sectionStyle, animationDelay: '0.3s'}}>
            <h4 style={sectionSubtitleStyle}>📞 Contact Info</h4>
            <div>
              <p style={contactInfoStyle}>
                <span style={iconStyle}>📞</span> +233 (553) 733 025
              </p>
              <p style={contactInfoStyle}>
                <span style={iconStyle}>✉️</span> info@skylink.com
              </p>
              <p style={contactInfoStyle}>
                <span style={iconStyle}>📍</span> 123 Aviation Blvd, Sky City
              </p>
            </div>
          </div>
        </div>

        <div style={footerBottomStyle}>
          <div style={footerBottomContentStyle}>
            <p style={{color: 'rgba(255,255,255,0.9)', margin: 0, fontSize: '1.1rem'}}>
              ✨ &copy; {currentYear} SkyLink. All rights reserved.
            </p>
            <div style={footerBottomLinksStyle}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
                <a 
                  key={item}
                  href={`/${item.toLowerCase().replace(/\s+/g, '')}`}
                  style={bottomLinkStyle}
                  onMouseOver={(e) => {
                    e.target.style.color = '#4ecdc4';
                    e.target.style.transform = 'scale(1.1)';
                    e.target.style.textShadow = '0 0 8px rgba(78, 205, 196, 0.5)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.color = 'rgba(255,255,255,0.8)';
                    e.target.style.transform = 'scale(1)';
                    e.target.style.textShadow = 'none';
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;