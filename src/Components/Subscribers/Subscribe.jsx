import React, { useState } from 'react'
import './Subscribe.css'

const Subscribe = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setError('Please enter your email address')
      return
    }
    
    if (!email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }
    
    setIsLoading(true)
    setError('')
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }, 1500)
  }

  return (
    <div className="subscribe-section">
      <div className="subscribe-container">
        <div className="subscribe-content">
          <div className="subscribe-text">
            <h2>Stay Updated with SkyLink</h2>
            <p>Get exclusive travel deals, destination guides, and insider tips delivered straight to your inbox.</p>
            <div className="subscribe-benefits">
              <div className="benefit-item">
                <i className="fas fa-percentage"></i>
                <span>Exclusive Discounts</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-map-marked-alt"></i>
                <span>Travel Guides</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-bell"></i>
                <span>Early Access</span>
              </div>
            </div>
          </div>
          
          <div className="subscribe-form-container">
            {!isSubscribed ? (
              <form className="subscribe-form" onSubmit={handleSubmit}>
                <div className="email-input-group">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                {error && <div className="subscribe-error">{error}</div>}
                <button 
                  type="submit" 
                  className="subscribe-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Subscribing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Subscribe Now
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="subscribe-success">
                <i className="fas fa-check-circle"></i>
                <h3>Successfully Subscribed!</h3>
                <p>Welcome to the SkyLink family! Check your email for confirmation.</p>
              </div>
            )}
            
            <div className="subscribe-privacy">
              <i className="fas fa-shield-alt"></i>
              <span>We respect your privacy. Unsubscribe at any time.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Subscribe
