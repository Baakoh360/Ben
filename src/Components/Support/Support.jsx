import React, { useState } from 'react'
// Note: Make sure to install @formspree/react: npm install @formspree/react
import { useForm, ValidationError } from '@formspree/react'

const Support = () => {
  // Using Formspree with your form ID
  const [state, handleSubmit] = useForm("xqazdgyv")
  
  const [activeFAQ, setActiveFAQ] = useState(null)

  const handleCallNow = () => {
    window.open('tel:+15551234567', '_self')
  }

  const handleSendEmail = () => {
    window.open('mailto:support@skylink.com?subject=General Inquiry&body=Hello, I would like to get in touch regarding...', '_blank')
  }

  const handleStartChat = () => {
    // You can replace this with your actual chat widget trigger
    alert('Live chat feature coming soon! Please use the contact form or call us directly.')
  }

  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=123+Aviation+Way,+New+York,+NY+10001', '_blank')
  }

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index)
  }

  const faqData = [
    {
      question: "How do I book a flight?",
      answer: "You can book a flight by visiting our Flights page, entering your travel details, and selecting from available options. You'll need to create an account or log in to complete your booking."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Our cancellation policy varies by fare type. Economy tickets typically allow changes with a fee, while premium tickets offer more flexibility. Please check your specific booking for detailed terms."
    },
    {
      question: "How can I check my flight status?",
      answer: "You can check your flight status by entering your flight number or booking reference on our website. We also send real-time updates via email and SMS."
    },
    {
      question: "Do you offer travel insurance?",
      answer: "Yes, we offer comprehensive travel insurance packages that cover medical emergencies, trip cancellations, lost luggage, and more. You can add insurance during the booking process."
    },
    {
      question: "How do I earn loyalty points?",
      answer: "You earn points for every dollar spent on flights, hotels, and other travel services. Points can be redeemed for future bookings, upgrades, and exclusive benefits."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and digital payment methods like PayPal and Apple Pay."
    }
  ]

  const contactMethods = [
    {
      icon: "📞",
      title: "Call Us",
      details: [
        "General Inquiries: +1 (555) 123-4567",
        "Flight Support: +1 (555) 123-4568",
        "24/7 Emergency: +1 (555) 123-4569"
      ],
      action: "Call Now",
      gradient: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
      onClick: handleCallNow
    },
    {
      icon: "✉️",
      title: "Email Us",
      details: [
        "General: info@skylink.com",
        "Support: support@skylink.com",
        "Bookings: bookings@skylink.com"
      ],
      action: "Send Email",
      gradient: "linear-gradient(135deg, #10b981, #06b6d4)",
      onClick: handleSendEmail
    },
    {
      icon: "💬",
      title: "Live Chat",
      details: [
        "Available 24/7",
        "Instant responses",
        "Multi-language support"
      ],
      action: "Start Chat",
      gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
      onClick: handleStartChat
    },
    {
      icon: "📍",
      title: "Visit Us",
      details: [
        "SkyLink Headquarters",
        "123 Aviation Way",
        "New York, NY 10001"
      ],
      action: "Get Directions",
      gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
      onClick: handleGetDirections
    }
  ]

  // Inline styles
  const styles = {
    container: {
     minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },

    hero: {
      position: 'relative',
      height: '70vh',
      background: 'linear-gradient(135deg, #731e8aff 0%, #3051a3ff 50%, #7c3aed 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: 'white',
      overflow: 'hidden'
    },
    heroContent: {
      position: 'relative',
      zIndex: 10,
      maxWidth: '1000px',
      padding: '0 20px'
    },
    heroTitle: {
      fontSize: '4.5rem',
      fontWeight: '900',
      marginBottom: '1.5rem',
      background: 'linear-gradient(45deg, #ffffff, #a5b4fc)',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textShadow: '0 4px 20px rgba(0,0,0,0.3)'
    },
    heroSubtitle: {
      fontSize: '1.5rem',
      marginBottom: '2rem',
      opacity: 0.9,
      fontWeight: 300
    },
    heroBadges: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    badge: {
      padding: '0.8rem 1.5rem',
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '50px',
      fontSize: '0.9rem',
      fontWeight: '500'
    },
    section: {
      padding: '5rem 0',
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '5rem 20px'
    },
    sectionTitle: {
      textAlign: 'center',
      marginBottom: '4rem'
    },
    sectionTitleH2: {
      fontSize: '3.5rem',
      fontWeight: '800',
      color: '#1f2937',
      marginBottom: '1rem'
    },
    sectionTitleP: {
      fontSize: '1.3rem',
      color: '#fbfcffff',
      maxWidth: '600px',
      margin: '0 auto'
    },
    methodsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      marginBottom: '3rem'
    },
    methodCard: {
      background: 'white',
      borderRadius: '25px',
      padding: '2.5rem',
      textAlign: 'center',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer'
    },
    methodIcon: {
      width: '90px',
      height: '90px',
      margin: '0 auto 2rem',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2.5rem',
      color: 'white',
      transition: 'transform 0.3s ease'
    },
    methodTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '1.5rem'
    },
    methodDetails: {
      marginBottom: '2rem'
    },
    methodDetailP: {
      color: '#6b7280',
      fontSize: '0.95rem',
      marginBottom: '0.5rem'
    },
    methodBtn: {
      background: 'linear-gradient(135deg, #1f2937, #374151)',
      color: 'white',
      border: 'none',
      padding: '1rem 2rem',
      borderRadius: '15px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    formContainer: {
      background: 'white',
      borderRadius: '25px',
      padding: '3rem',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
      maxWidth: '800px',
      margin: '0 auto'
    },
    formTitle: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    formTitleH2: {
      fontSize: '3rem',
      fontWeight: '800',
      color: '#1f2937',
      marginBottom: '1rem'
    },
    formTitleP: {
      fontSize: '1.1rem',
      color: '#6b7280'
    },
    successMessage: {
      background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
      color: '#166534',
      padding: '1.5rem',
      borderRadius: '15px',
      marginBottom: '2rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      border: '1px solid #86efac'
    },
    errorMessage: {
      background: 'linear-gradient(135deg, #fecaca, #fca5a5)',
      color: '#dc2626',
      padding: '1.5rem',
      borderRadius: '15px',
      marginBottom: '2rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      border: '1px solid #f87171'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '1.5rem'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    formLabel: {
      display: 'block',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '0.5rem'
    },
    formInput: {
      width: '100%',
      padding: '1rem 1.5rem',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit'
    },
    formInputFocus: {
      outline: 'none',
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    textarea: {
      width: '100%',
      padding: '1rem 1.5rem',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit',
      resize: 'vertical',
      minHeight: '120px'
    },
    submitBtn: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      border: 'none',
      padding: '1rem 3rem',
      borderRadius: '15px',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      margin: '2rem auto 0',
      minWidth: '200px',
      justifyContent: 'center'
    },
    faqContainer: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    faqItem: {
      background: 'white',
      borderRadius: '15px',
      marginBottom: '1rem',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden'
    },
    faqQuestion: {
      width: '100%',
      background: 'white',
      border: 'none',
      padding: '1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#1f2937',
      textAlign: 'left'
    },
    faqQuestionActive: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white'
    },
    faqAnswer: {
      maxHeight: '0',
      overflow: 'hidden',
      transition: 'max-height 0.3s ease'
    },
    faqAnswerActive: {
      maxHeight: '200px'
    },
    faqAnswerP: {
      padding: '0 1.5rem 1.5rem',
      color: '#6b7280',
      lineHeight: '1.6',
      margin: '0'
    },
    hoursGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem',
      maxWidth: '900px',
      margin: '0 auto'
    },
    hoursCard: {
      background: 'white',
      padding: '2.5rem',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
      textAlign: 'center'
    },
    hoursIcon: {
      width: '80px',
      height: '80px',
      margin: '0 auto 2rem',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2.5rem',
      color: 'white'
    },
    hoursTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '2rem'
    },
    hoursItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 0',
      borderBottom: '1px solid #e5e7eb'
    },
    hoursItemLast: {
      borderBottom: 'none'
    },
    hoursDay: {
      fontWeight: '600',
      color: '#374151'
    },
    hoursTime: {
      color: '#6b7280',
      fontSize: '0.9rem'
    }
  }

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Get in Touch</h1>
          <p style={styles.heroSubtitle}>We're here to help with all your travel needs. Reach out anytime, anywhere.</p>
          <div style={styles.heroBadges}>
            <div style={styles.badge}>🌍 Available Worldwide</div>
            <div style={styles.badge}>⚡ 24/7 Support</div>
            <div style={styles.badge}>🚀 Instant Response</div>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        {/* Contact Methods */}
        <div style={styles.sectionTitle}>
          <h2 style={styles.sectionTitleH2}>How Can We Help You?</h2>
          <p style={styles.sectionTitleP}>Choose your preferred way to connect with our expert support team</p>
        </div>
        
        <div style={styles.methodsGrid}>
          {contactMethods.map((method, index) => (
            <div 
              key={index} 
              style={styles.methodCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)'
              }}
            >
              <div style={{...styles.methodIcon, background: method.gradient}}>
                {method.icon}
              </div>
              <h3 style={styles.methodTitle}>{method.title}</h3>
              <div style={styles.methodDetails}>
                {method.details.map((detail, idx) => (
                  <p key={idx} style={styles.methodDetailP}>{detail}</p>
                ))}
              </div>
              <button 
                style={styles.methodBtn}
                onClick={method.onClick}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = 'none'
                }}
              >
                {method.action}
              </button>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div style={styles.formContainer}>
          <div style={styles.formTitle}>
            <h2 style={styles.formTitleH2}>Send Us a Message</h2>
            <p style={styles.formTitleP}>Have a question or need assistance? Fill out the form below and we'll get back to you within 24 hours.</p>
          </div>

          {/* Success/Error Messages */}
          {state.succeeded && (
            <div style={styles.successMessage}>
              <span style={{fontSize: '1.5rem'}}>✅</span>
              <div>
                <h3 style={{margin: 0, fontWeight: '600'}}>Message sent successfully!</h3>
                <p style={{margin: 0, fontSize: '0.9rem'}}>We'll get back to you soon.</p>
              </div>
            </div>
          )}

          {state.errors && state.errors.length > 0 && (
            <div style={styles.errorMessage}>
              <span style={{fontSize: '1.5rem'}}>❌</span>
              <div>
                <h3 style={{margin: 0, fontWeight: '600'}}>Error sending message</h3>
                <p style={{margin: 0, fontSize: '0.9rem'}}>Please check your fields and try again.</p>
              </div>
            </div>
          )}

          {/* FORMSPREE CONTACT FORM */}
          <form onSubmit={handleSubmit}>
            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label htmlFor="name" style={styles.formLabel}>Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  style={styles.formInput}
                  onFocus={(e) => Object.assign(e.target.style, styles.formInputFocus)}
                  onBlur={(e) => {e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'}}
                />
                <ValidationError 
                  prefix="Name" 
                  field="name"
                  errors={state.errors}
                  style={{color: '#dc2626', fontSize: '0.8rem', marginTop: '0.5rem'}}
                />
              </div>
              <div style={styles.formGroup}>
                <label htmlFor="email" style={styles.formLabel}>Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  style={styles.formInput}
                  onFocus={(e) => Object.assign(e.target.style, styles.formInputFocus)}
                  onBlur={(e) => {e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'}}
                />
                <ValidationError 
                  prefix="Email" 
                  field="email"
                  errors={state.errors}
                  style={{color: '#dc2626', fontSize: '0.8rem', marginTop: '0.5rem'}}
                />
              </div>
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="subject" style={styles.formLabel}>Subject *</label>
              <select
                id="subject"
                name="subject"
                required
                style={styles.formInput}
                onFocus={(e) => Object.assign(e.target.style, styles.formInputFocus)}
                onBlur={(e) => {e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'}}
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="booking">Booking Support</option>
                <option value="cancellation">Cancellation Request</option>
                <option value="refund">Refund Request</option>
                <option value="technical">Technical Issue</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
              <ValidationError 
                prefix="Subject" 
                field="subject"
                errors={state.errors}
                style={{color: '#dc2626', fontSize: '0.8rem', marginTop: '0.5rem'}}
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="message" style={styles.formLabel}>Message *</label>
              <textarea
                id="message"
                name="message"
                required
                rows="6"
                placeholder="Tell us how we can help you..."
                style={styles.textarea}
                onFocus={(e) => Object.assign(e.target.style, styles.formInputFocus)}
                onBlur={(e) => {e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'}}
              ></textarea>
              <ValidationError 
                prefix="Message" 
                field="message"
                errors={state.errors}
                style={{color: '#dc2626', fontSize: '0.8rem', marginTop: '0.5rem'}}
              />
            </div>

            <button 
              type="submit"
              disabled={state.submitting}
              style={{
                ...styles.submitBtn,
                opacity: state.submitting ? 0.7 : 1,
                cursor: state.submitting ? 'not-allowed' : 'pointer'
              }}
              onMouseEnter={(e) => {
                if (!state.submitting) {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.3)'
                }
              }}
              onMouseLeave={(e) => {
                if (!state.submitting) {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = 'none'
                }
              }}
            >
              {state.submitting ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid white',
                    borderTop: '2px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Sending Message...
                </>
              ) : (
                <>
                  <span style={{fontSize: '1.2rem'}}>📧</span>
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* FAQ Section */}
        <div style={{marginTop: '5rem'}}>
          <div style={styles.sectionTitle}>
            <h2 style={styles.sectionTitleH2}>Frequently Asked Questions</h2>
            <p style={styles.sectionTitleP}>Find answers to the most common questions about our services</p>
          </div>
          
          <div style={styles.faqContainer}>
            {faqData.map((faq, index) => (
              <div key={index} style={styles.faqItem}>
                <button 
                  style={{
                    ...styles.faqQuestion,
                    ...(activeFAQ === index ? styles.faqQuestionActive : {})
                  }}
                  onClick={() => toggleFAQ(index)}
                  onMouseEnter={(e) => {
                    if (activeFAQ !== index) {
                      e.target.style.backgroundColor = '#f9fafb'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeFAQ !== index) {
                      e.target.style.backgroundColor = 'white'
                    }
                  }}
                >
                  <span>{faq.question}</span>
                  <div style={{
                    fontSize: '1.5rem',
                    transform: activeFAQ === index ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                  }}>
                    ⌄
                  </div>
                </button>
                <div style={{
                  ...styles.faqAnswer,
                  ...(activeFAQ === index ? styles.faqAnswerActive : {})
                }}>
                  <p style={styles.faqAnswerP}>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Office Hours */}
        <div style={{marginTop: '5rem'}}>
          <div style={styles.sectionTitle}>
            <h2 style={styles.sectionTitleH2}>Office Hours</h2>
          </div>
          <div style={styles.hoursGrid}>
            <div style={styles.hoursCard}>
              <div style={{...styles.hoursIcon, background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)'}}>
                🕒
              </div>
              <h3 style={styles.hoursTitle}>Customer Service</h3>
              <div>
                <div style={styles.hoursItem}>
                  <span style={styles.hoursDay}>Monday - Friday</span>
                  <span style={styles.hoursTime}>8:00 AM - 8:00 PM EST</span>
                </div>
                <div style={styles.hoursItem}>
                  <span style={styles.hoursDay}>Saturday</span>
                  <span style={styles.hoursTime}>9:00 AM - 6:00 PM EST</span>
                </div>
                <div style={{...styles.hoursItem, ...styles.hoursItemLast}}>
                  <span style={styles.hoursDay}>Sunday</span>
                  <span style={styles.hoursTime}>10:00 AM - 4:00 PM EST</span>
                </div>
              </div>
            </div>
            
            <div style={styles.hoursCard}>
              <div style={{...styles.hoursIcon, background: 'linear-gradient(135deg, #ef4444, #f97316)'}}>
                🚨
              </div>
              <h3 style={styles.hoursTitle}>Emergency Support</h3>
              <div>
                <div style={styles.hoursItem}>
                  <span style={styles.hoursDay}>24/7 Available</span>
                  <span style={styles.hoursTime}>For urgent travel issues</span>
                </div>
                <div style={styles.hoursItem}>
                  <span style={styles.hoursDay}>Flight Changes</span>
                  <span style={styles.hoursTime}>Real-time assistance</span>
                </div>
                <div style={{...styles.hoursItem, ...styles.hoursItemLast}}>
                  <span style={styles.hoursDay}>Lost Luggage</span>
                  <span style={styles.hoursTime}>Immediate support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default Support