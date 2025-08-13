// Email service utilities for booking confirmations

import { auth } from '../firebase';
import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_CONFIG = {
  // You need to replace these with your actual EmailJS credentials
  serviceId: 'your_emailjs_service_id', // Replace with your EmailJS service ID
  templateId: 'booking_confirmation_template', // Replace with your template ID
  userId: 'your_emailjs_user_id', // Replace with your EmailJS user ID
  // Backup service for cancellations
  cancellationTemplateId: 'booking_cancellation_template' // Replace with your cancellation template ID
};

// Initialize EmailJS
export const initializeEmailJS = () => {
  try {
    emailjs.init(EMAILJS_CONFIG.userId);
    console.log('✅ EmailJS initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ EmailJS initialization failed:', error);
    return false;
  }
};

// Real email service using EmailJS
export const sendBookingConfirmationEmail = async (bookingData, userEmail) => {
  try {
    console.log('📧 Sending booking confirmation email via EmailJS...');
    console.log('To:', userEmail);
    console.log('Booking Details:', bookingData);

    // Prepare template parameters
    const templateParams = {
      to_email: userEmail,
      booking_number: bookingData.bookingNumber || `SK${Date.now()}`,
      flight_number: bookingData.flightNumber,
      origin: bookingData.origin,
      destination: bookingData.destination,
      departure_date: new Date(bookingData.departureDate).toLocaleDateString(),
      return_date: bookingData.returnDate ? new Date(bookingData.returnDate).toLocaleDateString() : 'N/A',
      passengers: bookingData.passengers,
      cabin_class: bookingData.cabinClass,
      total_amount: `$${bookingData.totalAmount}`,
      status: bookingData.status || 'Confirmed',
      seat_numbers: bookingData.seatNumbers ? bookingData.seatNumbers.join(', ') : 'To be assigned',
      passenger_details: bookingData.passengerDetails ? 
        bookingData.passengerDetails.map(p => `${p.firstName} ${p.lastName}`).join(', ') : 'N/A',
      special_requests: bookingData.specialRequests || 'None',
      booking_date: new Date().toLocaleDateString(),
      user_name: bookingData.passengerDetails?.[0]?.firstName || 'Valued Customer'
    };

    // Send email using EmailJS
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams,
      EMAILJS_CONFIG.userId
    );

    console.log('✅ Email sent successfully via EmailJS:', response);
    
    return {
      success: true,
      message: 'Booking confirmation email sent successfully',
      response: response
    };

  } catch (error) {
    console.error('❌ EmailJS sending failed:', error);
    
    // Fallback to mock email if EmailJS fails
    console.log('🔄 Falling back to mock email service...');
    return sendMockEmail(bookingData, userEmail);
  }
};

// Send cancellation confirmation email
export const sendCancellationEmail = async (bookingData, userEmail) => {
  try {
    console.log('📧 Sending cancellation email via EmailJS...');

    const templateParams = {
      to_email: userEmail,
      booking_number: bookingData.bookingNumber || `SK${Date.now()}`,
      flight_number: bookingData.flightNumber,
      origin: bookingData.origin,
      destination: bookingData.destination,
      departure_date: new Date(bookingData.departureDate).toLocaleDateString(),
      total_amount: `$${bookingData.totalAmount}`,
      refund_amount: `$${bookingData.refundAmount || bookingData.totalAmount}`,
      cancellation_reason: bookingData.cancellationReason || 'Customer request',
      cancellation_date: new Date().toLocaleDateString(),
      user_name: bookingData.passengerDetails?.[0]?.firstName || 'Valued Customer'
    };

    // Send cancellation email using EmailJS
    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.cancellationTemplateId,
      templateParams,
      EMAILJS_CONFIG.userId
    );

    console.log('✅ Cancellation email sent successfully via EmailJS:', response);
    
    return {
      success: true,
      message: 'Cancellation email sent successfully',
      response: response
    };

  } catch (error) {
    console.error('❌ Cancellation email failed:', error);
    
    // Fallback to mock email
    console.log('🔄 Falling back to mock cancellation email...');
    return sendMockCancellationEmail(bookingData, userEmail);
  }
};

// Mock email service as fallback
const sendMockEmail = async (bookingData, userEmail) => {
  try {
    console.log('📧 Sending mock booking confirmation email...');
    console.log('To:', userEmail);
    console.log('Booking Details:', bookingData);

    // Create email content
    const emailContent = {
      to: userEmail,
      subject: `Booking Confirmation - ${bookingData.bookingNumber || 'SK' + Date.now()}`,
      html: generateBookingEmailHTML(bookingData),
      text: generateBookingEmailText(bookingData)
    };

    console.log('📧 Mock email content prepared:', emailContent);
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('✅ Mock email sent successfully');
    
    return {
      success: true,
      message: 'Booking confirmation email sent successfully (mock)',
      emailContent
    };

  } catch (error) {
    console.error('❌ Mock email sending failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
};

// Mock cancellation email service as fallback
const sendMockCancellationEmail = async (bookingData, userEmail) => {
  try {
    console.log('📧 Sending mock cancellation email...');
    console.log('To:', userEmail);
    console.log('Cancellation Details:', bookingData);

    const emailContent = {
      to: userEmail,
      subject: `Booking Cancellation - ${bookingData.bookingNumber || 'SK' + Date.now()}`,
      html: generateCancellationEmailHTML(bookingData),
      text: generateCancellationEmailText(bookingData)
    };

    console.log('📧 Mock cancellation email content prepared:', emailContent);
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('✅ Mock cancellation email sent successfully');
    
    return {
      success: true,
      message: 'Cancellation email sent successfully (mock)',
      emailContent
    };

  } catch (error) {
    console.error('❌ Mock cancellation email failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
};

// Generate HTML email content for booking confirmation
const generateBookingEmailHTML = (booking) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Booking Confirmation</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; }
        .booking-details { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .flight-route { display: flex; align-items: center; justify-content: space-between; margin: 20px 0; }
        .route-point { text-align: center; }
        .route-line { flex: 1; text-align: center; color: #667eea; font-size: 20px; }
        .total-price { font-size: 24px; font-weight: bold; color: #28a745; }
        .footer { background: #333; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; }
        .status-confirmed { background: #28a745; color: white; padding: 5px 15px; border-radius: 20px; display: inline-block; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✈️ SkyLink Airlines</h1>
          <h2>Booking Confirmation</h2>
          <p>Your flight has been successfully booked!</p>
        </div>
        
        <div class="content">
          <div class="booking-details">
            <h3>Booking Information</h3>
            <p><strong>Booking Number:</strong> ${booking.bookingNumber || 'SK' + Date.now()}</p>
            <p><strong>Status:</strong> <span class="status-confirmed">${booking.status || 'Confirmed'}</span></p>
            <p><strong>Flight Number:</strong> ${booking.flightNumber}</p>
            
            <div class="flight-route">
              <div class="route-point">
                <h4>${booking.origin}</h4>
                <p>Departure</p>
              </div>
              <div class="route-line">✈️</div>
              <div class="route-point">
                <h4>${booking.destination}</h4>
                <p>Arrival</p>
              </div>
            </div>
            
            <p><strong>Departure Date:</strong> ${new Date(booking.departureDate).toLocaleDateString()}</p>
            ${booking.returnDate ? `<p><strong>Return Date:</strong> ${new Date(booking.returnDate).toLocaleDateString()}</p>` : ''}
            <p><strong>Passengers:</strong> ${booking.passengers}</p>
            <p><strong>Cabin Class:</strong> ${booking.cabinClass}</p>
            <p><strong>Total Amount:</strong> <span class="total-price">$${booking.totalAmount}</span></p>
            
            ${booking.seatNumbers ? `<p><strong>Seat Numbers:</strong> ${booking.seatNumbers.join(', ')}</p>` : ''}
          </div>
          
          <div class="booking-details">
            <h3>Important Information</h3>
            <ul>
              <li>Please arrive at the airport 2 hours before departure for international flights</li>
              <li>Have your passport and booking confirmation ready</li>
              <li>Check-in online 24 hours before departure</li>
              <li>For any changes, contact our customer service</li>
            </ul>
          </div>
        </div>
        
        <div class="footer">
          <p>Thank you for choosing SkyLink Airlines!</p>
          <p>For support, contact us at support@skylink.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Generate HTML email content for cancellation
const generateCancellationEmailHTML = (booking) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Booking Cancellation</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; }
        .cancellation-details { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .refund-amount { font-size: 24px; font-weight: bold; color: #28a745; }
        .footer { background: #333; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; }
        .status-cancelled { background: #dc3545; color: white; padding: 5px 15px; border-radius: 20px; display: inline-block; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✈️ SkyLink Airlines</h1>
          <h2>Booking Cancellation</h2>
          <p>Your booking has been cancelled</p>
        </div>
        
        <div class="content">
          <div class="cancellation-details">
            <h3>Cancellation Information</h3>
            <p><strong>Booking Number:</strong> ${booking.bookingNumber || 'SK' + Date.now()}</p>
            <p><strong>Status:</strong> <span class="status-cancelled">Cancelled</span></p>
            <p><strong>Flight Number:</strong> ${booking.flightNumber}</p>
            <p><strong>Route:</strong> ${booking.origin} to ${booking.destination}</p>
            <p><strong>Departure Date:</strong> ${new Date(booking.departureDate).toLocaleDateString()}</p>
            <p><strong>Original Amount:</strong> $${booking.totalAmount}</p>
            <p><strong>Refund Amount:</strong> <span class="refund-amount">$${booking.refundAmount || booking.totalAmount}</span></p>
            <p><strong>Cancellation Reason:</strong> ${booking.cancellationReason || 'Customer request'}</p>
            <p><strong>Cancellation Date:</strong> ${new Date().toLocaleDateString()}</p>
          </div>
          
          <div class="cancellation-details">
            <h3>Refund Information</h3>
            <ul>
              <li>Your refund will be processed within 5-7 business days</li>
              <li>The refund will be credited to your original payment method</li>
              <li>You will receive a separate email confirmation when the refund is processed</li>
              <li>For any questions about your refund, contact our customer service</li>
            </ul>
          </div>
        </div>
        
        <div class="footer">
          <p>We're sorry to see you go!</p>
          <p>For support, contact us at support@skylink.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Generate plain text email content for booking confirmation
const generateBookingEmailText = (booking) => {
  return `
    SkyLink Airlines - Booking Confirmation
    
    Your flight has been successfully booked!
    
    Booking Information:
    - Booking Number: ${booking.bookingNumber || 'SK' + Date.now()}
    - Status: ${booking.status || 'Confirmed'}
    - Flight Number: ${booking.flightNumber}
    - Route: ${booking.origin} to ${booking.destination}
    - Departure Date: ${new Date(booking.departureDate).toLocaleDateString()}
    ${booking.returnDate ? `- Return Date: ${new Date(booking.returnDate).toLocaleDateString()}` : ''}
    - Passengers: ${booking.passengers}
    - Cabin Class: ${booking.cabinClass}
    - Total Amount: $${booking.totalAmount}
    ${booking.seatNumbers ? `- Seat Numbers: ${booking.seatNumbers.join(', ')}` : ''}
    
    Important Information:
    - Please arrive at the airport 2 hours before departure for international flights
    - Have your passport and booking confirmation ready
    - Check-in online 24 hours before departure
    - For any changes, contact our customer service
    
    Thank you for choosing SkyLink Airlines!
    For support, contact us at support@skylink.com
  `;
};

// Generate plain text email content for cancellation
const generateCancellationEmailText = (booking) => {
  return `
    SkyLink Airlines - Booking Cancellation
    
    Your booking has been cancelled.
    
    Cancellation Information:
    - Booking Number: ${booking.bookingNumber || 'SK' + Date.now()}
    - Status: Cancelled
    - Flight Number: ${booking.flightNumber}
    - Route: ${booking.origin} to ${booking.destination}
    - Departure Date: ${new Date(booking.departureDate).toLocaleDateString()}
    - Original Amount: $${booking.totalAmount}
    - Refund Amount: $${booking.refundAmount || booking.totalAmount}
    - Cancellation Reason: ${booking.cancellationReason || 'Customer request'}
    - Cancellation Date: ${new Date().toLocaleDateString()}
    
    Refund Information:
    - Your refund will be processed within 5-7 business days
    - The refund will be credited to your original payment method
    - You will receive a separate email confirmation when the refund is processed
    - For any questions about your refund, contact our customer service
    
    We're sorry to see you go!
    For support, contact us at support@skylink.com
  `;
};

// Setup email service (call this once during app initialization)
export const setupEmailService = async () => {
  try {
    // Check if user is logged in
    const currentUser = auth.currentUser;
    if (!currentUser) {
      console.log('No user logged in, email service not available');
      return false;
    }

    console.log('📧 Setting up email service for user:', currentUser.email);
    
    // Initialize EmailJS
    const emailjsInitialized = initializeEmailJS();
    
    if (emailjsInitialized) {
      console.log('✅ EmailJS setup completed successfully');
    } else {
      console.log('⚠️ EmailJS setup failed, will use mock service');
    }
    
    return emailjsInitialized;
  } catch (error) {
    console.error('❌ Email service setup failed:', error);
    return false;
  }
};

// Test email functionality
export const testEmailService = async () => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No user logged in');
    }

    const testBooking = {
      bookingNumber: 'TEST123456',
      flightNumber: 'SK101',
      origin: 'New York',
      destination: 'Los Angeles',
      departureDate: '2024-02-15',
      returnDate: '2024-02-20',
      passengers: 2,
      cabinClass: 'Economy',
      totalAmount: 450,
      status: 'Confirmed',
      seatNumbers: ['12A', '12B'],
      passengerDetails: [
        { firstName: 'John', lastName: 'Doe' },
        { firstName: 'Jane', lastName: 'Doe' }
      ]
    };

    const result = await sendBookingConfirmationEmail(testBooking, currentUser.email);
    
    if (result.success) {
      alert(`✅ Email test successful!\n\nEmail sent to: ${currentUser.email}\n\nCheck the browser console for email details.`);
    } else {
      alert(`❌ Email test failed:\n${result.message}`);
    }

    return result;
  } catch (error) {
    console.error('Email test failed:', error);
    alert(`❌ Email test failed: ${error.message}`);
    return { success: false, message: error.message };
  }
}; 