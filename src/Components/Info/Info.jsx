import React, { useState } from 'react'
import './Info.css'

const Info = () => {
  const [activeTab, setActiveTab] = useState('general')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const faqData = {
    general: [
      {
        id: 1,
        question: "How do I book a flight with SkyLink?",
        answer: "Booking a flight is easy! Simply navigate to the Flights page, enter your travel details including departure and arrival cities, dates, and number of passengers. Browse available flights and click 'Book Now' to complete your reservation."
      },
      {
        id: 2,
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and digital wallets including PayPal, Apple Pay, and Google Pay. All transactions are secure and encrypted."
      },
      {
        id: 3,
        question: "Can I cancel or modify my booking?",
        answer: "Yes, you can modify or cancel your booking up to 24 hours before departure. Log into your account, go to 'My Bookings', and select the option to modify or cancel. Note that cancellation fees may apply based on your fare type."
      }
    ],
    luggage: [
      {
        id: 4,
        question: "What's included in my baggage allowance?",
        answer: "Standard baggage allowance includes one carry-on bag (up to 7kg) and one personal item. Checked baggage allowance varies by fare type - Economy includes 1 bag (23kg), Premium Economy 2 bags, and Business/First Class 3 bags."
      },
      {
        id: 5,
        question: "Can I purchase additional baggage?",
        answer: "Yes, you can purchase additional baggage during booking or up to 24 hours before departure. Additional bags cost $50-75 depending on your route and can be added through your booking management page."
      },
      {
        id: 6,
        question: "What items are prohibited in checked luggage?",
        answer: "Prohibited items include flammable liquids, explosives, weapons, and certain electronics with lithium batteries. For a complete list, please check our baggage policy page or contact our support team."
      }
    ],
    lounge: [
      {
        id: 7,
        question: "How do I access SkyLink lounges?",
        answer: "Access to SkyLink lounges is available to Business and First Class passengers, SkyLink Elite members, and passengers who purchase lounge access. You can also access lounges using certain credit cards or by purchasing a day pass."
      },
      {
        id: 8,
        question: "What amenities are available in the lounges?",
        answer: "Our lounges offer complimentary Wi-Fi, refreshments, comfortable seating, workstations, shower facilities, and premium food and beverage options. Some lounges also feature spa services and children's play areas."
      },
      {
        id: 9,
        question: "Can I bring guests to the lounge?",
        answer: "Elite members can bring guests depending on their membership tier. Business and First Class passengers can typically bring one guest. Additional guests can be accommodated for a fee at most locations."
      }
    ]
  }

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id)
  }

  const tabs = [
    { id: 'general', label: 'General', icon: 'fas fa-info-circle' },
    { id: 'luggage', label: 'Luggage', icon: 'fas fa-suitcase' },
    { id: 'lounge', label: 'Lounge', icon: 'fas fa-couch' }
  ]

  return (
    <div className="info-section">
      <div className="info-container">
        <div className="info-header">
          <h1>Help Center</h1>
          <p>Find answers to frequently asked questions and get the support you need</p>
        </div>

        <div className="info-content">
          <div className="info-sidebar">
            <div className="info-tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`info-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <i className={tab.icon}></i>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="info-contact">
              <h3>Still Need Help?</h3>
              <p>Our support team is here to help you 24/7</p>
              <div className="contact-methods">
                <div className="contact-method">
                  <i className="fas fa-phone"></i>
                  <div>
                    <strong>Call Us</strong>
                    <span>1-800-SKYLINK</span>
                  </div>
                </div>
                <div className="contact-method">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <strong>Email Us</strong>
                    <span>support@skylink.com</span>
                  </div>
                </div>
                <div className="contact-method">
                  <i className="fas fa-comments"></i>
                  <div>
                    <strong>Live Chat</strong>
                    <span>Available 24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="info-main">
            <div className="faq-section">
              <h2>{tabs.find(tab => tab.id === activeTab)?.label} Questions</h2>
              
              <div className="faq-list">
                {faqData[activeTab].map(faq => (
                  <div key={faq.id} className="faq-item">
                    <button
                      className={`faq-question ${expandedFaq === faq.id ? 'expanded' : ''}`}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <i className={`fas fa-chevron-${expandedFaq === faq.id ? 'up' : 'down'}`}></i>
                    </button>
                    <div className={`faq-answer ${expandedFaq === faq.id ? 'expanded' : ''}`}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-resources">
              <h3>Additional Resources</h3>
              <div className="resource-grid">
                <div className="resource-card">
                  <i className="fas fa-book"></i>
                  <h4>Travel Guide</h4>
                  <p>Comprehensive guide to destinations, local customs, and travel tips</p>
                  <button className="resource-btn">Read Guide</button>
                </div>
                <div className="resource-card">
                  <i className="fas fa-map"></i>
                  <h4>Route Map</h4>
                  <p>Explore our network of destinations and flight routes worldwide</p>
                  <button className="resource-btn">View Map</button>
                </div>
                <div className="resource-card">
                  <i className="fas fa-file-alt"></i>
                  <h4>Travel Policies</h4>
                  <p>Detailed information about baggage, cancellation, and travel policies</p>
                  <button className="resource-btn">View Policies</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Info
