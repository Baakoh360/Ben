import React, { useState } from 'react'

const Lounge = () => {
  const [selectedLounge, setSelectedLounge] = useState(null)
  const [selectedMembership, setSelectedMembership] = useState(null)
  const [showPayment, setShowPayment] = useState(false)
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    email: '',
    phone: ''
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const lounges = [
    {
      id: 1,
      name: "SkyLink Premium Lounge",
      location: "JFK International Airport",
      terminal: "Terminal 4",
      amenities: ["Complimentary Food & Beverages", "Free Wi-Fi", "Business Center", "Shower Facilities", "Sleeping Pods"],
      hours: "24/7",
      price: "$45",
      priceValue: 45,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 1247
    },
    {
      id: 2,
      name: "SkyLink Business Lounge",
      location: "Heathrow Airport",
      terminal: "Terminal 5",
      amenities: ["Premium Dining", "Conference Rooms", "Spa Services", "Kids Zone", "Premium Bar"],
      hours: "6:00 AM - 10:00 PM",
      price: "$65",
      priceValue: 65,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 892
    },
    {
      id: 3,
      name: "SkyLink First Class Lounge",
      location: "Dubai International Airport",
      terminal: "Terminal 3",
      amenities: ["Gourmet Restaurant", "Private Suites", "Butler Service", "Spa & Wellness", "Premium Champagne"],
      hours: "24/7",
      price: "$120",
      priceValue: 120,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      rating: 5.0,
      reviews: 567
    }
  ]

  const benefits = [
    {
      icon: "🍽️",
      title: "Gourmet Dining",
      description: "Enjoy complimentary gourmet meals, snacks, and premium beverages"
    },
    {
      icon: "📶",
      title: "High-Speed Wi-Fi", 
      description: "Stay connected with complimentary high-speed internet access"
    },
    {
      icon: "💼",
      title: "Business Facilities",
      description: "Work efficiently with dedicated business centers and meeting rooms"
    },
    {
      icon: "🧘",
      title: "Wellness Services",
      description: "Relax with shower facilities, spa services, and sleeping pods"
    }
  ]

  const memberships = [
    {
      title: "Day Pass",
      price: "$45",
      priceValue: 45,
      period: "per day",
      features: ["Single day access", "All lounge amenities", "Valid for 24 hours", "No commitment"],
      popular: false
    },
    {
      title: "Monthly Pass", 
      price: "$299",
      priceValue: 299,
      period: "per month",
      features: ["Unlimited lounge access", "All SkyLink lounges worldwide", "Priority booking", "Guest privileges"],
      popular: true
    },
    {
      title: "Annual Pass",
      price: "$2,999", 
      priceValue: 2999,
      period: "per year",
      features: ["Unlimited access for 12 months", "All premium amenities", "VIP concierge service", "Family access included"],
      popular: false
    }
  ]

  const handleLoungeSelect = (lounge) => {
    setSelectedLounge(lounge)
    setSelectedMembership(null)
  }

  const handleMembershipSelect = (membership) => {
    setSelectedMembership(membership)
    setSelectedLounge(null)
    setShowPayment(true)
  }

  const handleBooking = () => {
    setShowPayment(true)
  }

  const handlePaymentInputChange = (field, value) => {
    setPaymentData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = matches && matches[0] || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const formatExpiryDate = (value) => {
    const v = value.replace(/\D/g, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  const getCurrentItem = () => {
    return selectedLounge || selectedMembership
  }

  const getCurrentPrice = () => {
    const item = getCurrentItem()
    return item ? item.priceValue : 0
  }

  const getTax = () => {
    return Math.round(getCurrentPrice() * 0.08 * 100) / 100
  }

  const getTotal = () => {
    return getCurrentPrice() + getTax()
  }

  const processPayment = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setIsProcessing(false)
    
    const item = getCurrentItem()
    const itemType = selectedLounge ? 'Lounge Access' : 'Membership'
    
    alert(`Payment successful! Your ${itemType} for "${item.name || item.title}" has been confirmed. You will receive a confirmation email shortly.`)
    
    // Reset all states
    setSelectedLounge(null)
    setSelectedMembership(null)
    setShowPayment(false)
    setPaymentData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      email: '',
      phone: ''
    })
  }

  const closeAllModals = () => {
    setSelectedLounge(null)
    setSelectedMembership(null)
    setShowPayment(false)
  }

  return (
    <>
      <style jsx>{`
        .container {
          min-height: 100vh;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .hero {
          height: 100vh;
          background: linear-gradient(rgba(15, 23, 42, 0.7), rgba(30, 41, 59, 0.8)), 
                      url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 800px;
          padding: 0 2rem;
          z-index: 10;
          position: relative;
        }

        .hero h1 {
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 800;
          margin-bottom: 2rem;
          background: linear-gradient(135deg, #ffffff 0%, #e0f2fe 50%, #bbdefb 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
        }

        .hero p {
          font-size: 1.5rem;
          margin-bottom: 3rem;
          color: #e3f2fd;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary {
          padding: 1rem 2rem;
          background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
          color: white;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(25, 118, 210, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 15px 35px rgba(25, 118, 210, 0.4);
        }

        .btn-secondary {
          padding: 1rem 2rem;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .section {
          padding: 6rem 2rem;
        }

        .section-light {
          background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%);
        }

        .section-white {
          background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%);
        }

        .section-dark {
          background: linear-gradient(135deg, #1e293b 0%, #1976d2 100%);
          color: white;
        }

        .container-max {
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          text-align: center;
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          color: #1e293b;
        }

        .section-dark .section-title {
          color: white;
        }

        .section-subtitle {
          text-align: center;
          font-size: 1.25rem;
          color: #64748b;
          max-width: 600px;
          margin: 0 auto 4rem;
          line-height: 1.6;
        }

        .section-dark .section-subtitle {
          color: #e3f2fd;
        }

        .grid {
          display: grid;
          gap: 2rem;
        }

        .grid-4 {
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }

        .grid-3 {
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        }

        .benefit-card {
          background: white;
          padding: 2.5rem;
          border-radius: 2rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.4s ease;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        .benefit-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .benefit-icon {
          width: 5rem;
          height: 5rem;
          border-radius: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 1.5rem;
          transition: transform 0.3s ease;
        }

        .benefit-card:hover .benefit-icon {
          transform: scale(1.1);
        }

        .benefit-icon-1 { background: linear-gradient(135deg, #fbbf24, #f59e0b); }
        .benefit-icon-2 { background: linear-gradient(135deg, #3b82f6, #06b6d4); }
        .benefit-icon-3 { background: linear-gradient(135deg, #8b5cf6, #6366f1); }
        .benefit-icon-4 { background: linear-gradient(135deg, #10b981, #059669); }

        .benefit-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1rem;
        }

        .benefit-description {
          color: #64748b;
          line-height: 1.6;
        }

        .lounge-card {
          background: white;
          border-radius: 2rem;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.4s ease;
        }

        .lounge-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        .lounge-image {
          position: relative;
          height: 16rem;
          overflow: hidden;
        }

        .lounge-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .lounge-card:hover .lounge-image img {
          transform: scale(1.1);
        }

        .lounge-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(transparent 0%, rgba(0, 0, 0, 0.6) 100%);
          display: flex;
          align-items: end;
          justify-content: center;
          padding-bottom: 1rem;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .lounge-card:hover .lounge-overlay {
          opacity: 1;
        }

        .lounge-book-btn {
          background: white;
          color: #1e293b;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .lounge-book-btn:hover {
          background: #1976d2;
          color: white;
          transform: translateY(-2px) scale(1.05);
        }

        .lounge-rating {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .lounge-info {
          padding: 1.5rem;
        }

        .lounge-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .lounge-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          margin: 0;
          padding-right: 1rem;
        }

        .lounge-price {
          text-align: right;
        }

        .price {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1976d2;
          display: block;
        }

        .price-label {
          font-size: 0.8rem;
          color: #64748b;
        }

        .lounge-details {
          margin-bottom: 1rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          font-size: 0.9rem;
          color: #64748b;
          margin-bottom: 0.5rem;
        }

        .detail-icon {
          margin-right: 0.5rem;
        }

        .amenities-title {
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }

        .amenity-item {
          display: flex;
          align-items: center;
          font-size: 0.9rem;
          color: #64748b;
          margin-bottom: 0.25rem;
        }

        .amenity-dot {
          width: 0.5rem;
          height: 0.5rem;
          background: #1976d2;
          border-radius: 50%;
          margin-right: 0.5rem;
        }

        .membership-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          padding: 2.5rem;
          border-radius: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.4s ease;
          position: relative;
        }

        .membership-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255, 255, 255, 0.4);
        }

        .membership-popular {
          border: 2px solid #ffd700;
          transform: translateY(-10px) scale(1.05);
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%);
        }

        .popular-badge {
          position: absolute;
          top: -1rem;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, #ffd700 0%, #ff8f00 100%);
          color: #1e293b;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 700;
        }

        .membership-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .membership-title {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .membership-price {
          font-size: 3rem;
          font-weight: 700;
          margin-right: 0.5rem;
        }

        .membership-period {
          font-size: 1.25rem;
          color: #e3f2fd;
        }

        .feature-list {
          list-style: none;
          padding: 0;
          margin-bottom: 2rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
          color: #e3f2fd;
        }

        .feature-check {
          color: #4ade80;
          margin-right: 0.75rem;
          font-weight: 700;
        }

        .membership-btn {
          width: 100%;
          padding: 1rem;
          border-radius: 1rem;
          border: none;
          font-weight: 600;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .membership-btn-regular {
          background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
        }

        .membership-btn-popular {
          background: linear-gradient(135deg, #ffd700 0%, #ff8f00 100%);
          color: #1e293b;
        }

        .membership-btn:hover {
          transform: translateY(-2px) scale(1.05);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

        .modal-content {
          background: white;
          border-radius: 2rem;
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
          animation: slideIn 0.3s ease-out;
        }

        .payment-modal {
          max-width: 500px;
        }

        .modal-header {
          position: sticky;
          top: 0;
          background: white;
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
          border-radius: 2rem 2rem 0 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin: 0;
        }

        .close-btn {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: #f1f5f9;
          border: none;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-btn:hover {
          background: #e2e8f0;
        }

        .modal-body {
          padding: 1.5rem;
        }

        .lounge-summary {
          display: flex;
          gap: 1.5rem;
          background: linear-gradient(135deg, #e0f2fe 0%, #e8f4f8 100%);
          padding: 1.5rem;
          border-radius: 1rem;
          margin-bottom: 2rem;
        }

        .summary-image {
          width: 8rem;
          height: 6rem;
          object-fit: cover;
          border-radius: 1rem;
        }

        .summary-info h4 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }

        .summary-detail {
          display: flex;
          align-items: center;
          font-size: 0.9rem;
          color: #64748b;
          margin-bottom: 0.25rem;
        }

        .summary-price {
          font-weight: 600;
          color: #1976d2;
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
        }

        .btn-cancel {
          padding: 0.75rem 2rem;
          background: #e2e8f0;
          color: #475569;
          border: none;
          border-radius: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-cancel:hover {
          background: #cbd5e1;
        }

        .btn-book {
          padding: 0.75rem 2rem;
          background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
          color: white;
          border: none;
          border-radius: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-book:hover {
          transform: translateY(-2px) scale(1.05);
        }

        /* Payment Form Styles */
        .payment-section {
          margin-bottom: 2rem;
        }

        .payment-header {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
        }

        .payment-icon {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 0.5rem;
          background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 0.75rem;
          color: white;
          font-weight: 700;
        }

        .payment-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          margin: 0;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .form-input {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 0.75rem;
          font-size: 1rem;
          transition: all 0.2s ease;
          background: white;
        }

        .form-input:focus {
          outline: none;
          border-color: #1976d2;
          box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
        }

        .card-icons {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .card-icon {
          width: 2rem;
          height: 1.25rem;
          border-radius: 0.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 600;
          color: white;
        }

        .visa { background: #1A1F71; }
        .mastercard { background: #EB001B; }
        .amex { background: #006FCF; }

        .order-summary {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 1rem;
          margin-bottom: 1.5rem;
        }

        .summary-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1rem;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          color: #64748b;
        }

        .summary-total {
          display: flex;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
          font-weight: 700;
          color: #1e293b;
          font-size: 1.125rem;
        }

        .pay-btn {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          border: none;
          border-radius: 1rem;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .pay-btn:hover:not(:disabled) {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        }

        .pay-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .processing-spinner {
          width: 1.25rem;
          height: 1.25rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: 3rem;
          }
          
          .hero p {
            font-size: 1.25rem;
          }
          
          .section-title {
            font-size: 2.5rem;
          }
          
          .grid-3 {
            grid-template-columns: 1fr;
          }
          
          .grid-4 {
            grid-template-columns: 1fr;
          }
          
          .lounge-summary {
            flex-direction: column;
            text-align: center;
          }
          
          .summary-image {
            width: 100%;
            height: 10rem;
          }
          
          .membership-popular {
            transform: none;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container">
        {/* Hero Section */}
        <div className="hero">
          <div className="hero-content">
            <h1>Premium Airport Lounges</h1>
            <p>Experience luxury and comfort at airports worldwide with SkyLink's exclusive lounge network</p>
            <div className="hero-buttons">
              <button className="btn-primary">Explore Lounges</button>
              <button className="btn-secondary">Watch Tour</button>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="section section-light">
          <div className="container-max">
            <h2 className="section-title">Why Choose SkyLink Lounges?</h2>
            <p className="section-subtitle">
              Discover the exceptional amenities and services that make our lounges the preferred choice for discerning travelers
            </p>
            
            <div className="grid grid-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-card">
                  <div className={`benefit-icon benefit-icon-${index + 1}`}>
                    {benefit.icon}
                  </div>
                  <h3 className="benefit-title">{benefit.title}</h3>
                  <p className="benefit-description">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lounges Section */}
        <div className="section section-white">
          <div className="container-max">
            <h2 className="section-title">Our Premium Lounges</h2>
            <p className="section-subtitle">
              Experience luxury at the world's finest airports with our carefully curated lounge locations
            </p>
            
            <div className="grid grid-3">
              {lounges.map((lounge) => (
                <div key={lounge.id} className="lounge-card">
                  <div className="lounge-image">
                    <img src={lounge.image} alt={lounge.name} />
                    <div className="lounge-overlay">
                      <button 
                        className="lounge-book-btn"
                        onClick={() => handleLoungeSelect(lounge)}
                      >
                        Book Access
                      </button>
                    </div>
                    <div className="lounge-rating">
                      ⭐ {lounge.rating}
                    </div>
                  </div>
                  
                  <div className="lounge-info">
                    <div className="lounge-header">
                      <h3 className="lounge-name">{lounge.name}</h3>
                      <div className="lounge-price">
                        <span className="price">{lounge.price}</span>
                        <span className="price-label">per person</span>
                      </div>
                    </div>
                    
                    <div className="lounge-details">
                      <div className="detail-item">
                        <span className="detail-icon">📍</span>
                        {lounge.location}
                      </div>
                      <div className="detail-item">
                        <span className="detail-icon">✈️</span>
                        {lounge.terminal}
                      </div>
                      <div className="detail-item">
                        <span className="detail-icon">🕐</span>
                        {lounge.hours}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="amenities-title">Key Amenities:</h4>
                      {lounge.amenities.slice(0, 3).map((amenity, i) => (
                        <div key={i} className="amenity-item">
                          <span className="amenity-dot"></span>
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Membership Section */}
        <div className="section section-dark">
          <div className="container-max">
            <h2 className="section-title">Lounge Membership Programs</h2>
            <p className="section-subtitle">
              Choose the perfect plan for your travel needs and unlock exclusive benefits
            </p>
            
            <div className="grid grid-3">
              {memberships.map((membership, index) => (
                <div 
                  key={index} 
                  className={`membership-card ${membership.popular ? 'membership-popular' : ''}`}
                >
                  {membership.popular && (
                    <div className="popular-badge">Most Popular</div>
                  )}
                  
                  <div className="membership-header">
                    <h3 className="membership-title">{membership.title}</h3>
                    <div>
                      <span className="membership-price">{membership.price}</span>
                      <span className="membership-period">{membership.period}</span>
                    </div>
                  </div>
                  
                  <ul className="feature-list">
                    {membership.features.map((feature, i) => (
                      <li key={i} className="feature-item">
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    className={`membership-btn ${membership.popular ? 'membership-btn-popular' : 'membership-btn-regular'}`}
                    onClick={() => handleMembershipSelect(membership)}
                  >
                    Get {membership.title}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lounge Booking Modal */}
        {selectedLounge && !showPayment && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3 className="modal-title">Book Lounge Access</h3>
                <button className="close-btn" onClick={closeAllModals}>
                  ✕
                </button>
              </div>

              <div className="modal-body">
                <div className="lounge-summary">
                  <img 
                    src={selectedLounge.image} 
                    alt={selectedLounge.name}
                    className="summary-image"
                  />
                  <div className="summary-info">
                    <h4>{selectedLounge.name}</h4>
                    <div className="summary-detail">
                      <span className="detail-icon">📍</span>
                      {selectedLounge.location}
                    </div>
                    <div className="summary-detail">
                      <span className="detail-icon">✈️</span>
                      {selectedLounge.terminal}
                    </div>
                    <div className="summary-detail">
                      <span className="detail-icon">🕐</span>
                      {selectedLounge.hours}
                    </div>
                    <div className="summary-detail summary-price">
                      <span className="detail-icon">💰</span>
                      {selectedLounge.price} per person
                    </div>
                  </div>
                </div>

                <div className="modal-actions">
                  <button className="btn-cancel" onClick={closeAllModals}>
                    Cancel
                  </button>
                  <button className="btn-book" onClick={handleBooking}>
                    Proceed to Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {showPayment && (
          <div className="modal-overlay">
            <div className="modal-content payment-modal">
              <div className="modal-header">
                <h3 className="modal-title">Secure Payment</h3>
                <button className="close-btn" onClick={closeAllModals}>
                  ✕
                </button>
              </div>

              <div className="modal-body">
                {/* Order Summary */}
                <div className="order-summary">
                  <h4 className="summary-title">Order Summary</h4>
                  <div className="summary-row">
                    <span>{getCurrentItem()?.name || getCurrentItem()?.title}</span>
                    <span>${getCurrentPrice()}</span>
                  </div>
                  <div className="summary-row">
                    <span>Taxes & Fees</span>
                    <span>${getTax()}</span>
                  </div>
                  <div className="summary-total">
                    <span>Total</span>
                    <span>${getTotal()}</span>
                  </div>
                </div>

                {/* Payment Form */}
                <div className="payment-section">
                  <div className="payment-header">
                    <div className="payment-icon">💳</div>
                    <h4 className="payment-title">Payment Information</h4>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Card Number</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="1234 5678 9012 3456"
                      value={paymentData.cardNumber}
                      onChange={(e) => handlePaymentInputChange('cardNumber', formatCardNumber(e.target.value))}
                      maxLength={19}
                    />
                    <div className="card-icons">
                      <div className="card-icon visa">VISA</div>
                      <div className="card-icon mastercard">MC</div>
                      <div className="card-icon amex">AMEX</div>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Expiry Date</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="MM/YY"
                        value={paymentData.expiryDate}
                        onChange={(e) => handlePaymentInputChange('expiryDate', formatExpiryDate(e.target.value))}
                        maxLength={5}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="123"
                        value={paymentData.cvv}
                        onChange={(e) => handlePaymentInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cardholder Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="John Doe"
                      value={paymentData.cardholderName}
                      onChange={(e) => handlePaymentInputChange('cardholderName', e.target.value)}
                    />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="payment-section">
                  <div className="payment-header">
                    <div className="payment-icon">📧</div>
                    <h4 className="payment-title">Contact Information</h4>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="john@example.com"
                      value={paymentData.email}
                      onChange={(e) => handlePaymentInputChange('email', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+1 (555) 123-4567"
                      value={paymentData.phone}
                      onChange={(e) => handlePaymentInputChange('phone', e.target.value)}
                    />
                  </div>
                </div>

                {/* Payment Button */}
                <button 
                  className="pay-btn" 
                  onClick={processPayment}
                  disabled={isProcessing || !paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.cardholderName || !paymentData.email}
                >
                  {isProcessing ? (
                    <>
                      <div className="processing-spinner"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      🔒 Pay ${getTotal()}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Lounge