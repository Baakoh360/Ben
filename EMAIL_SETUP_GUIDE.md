# Email Setup Guide for SkyLink Airlines

## Overview
This guide explains how to set up real email functionality for booking confirmations in your SkyLink Airlines application.

## Current Implementation
The app currently uses a **mock email service** that logs email content to the browser console. This is perfect for development and testing.

## Real Email Integration Options

### Option 1: EmailJS (Recommended for Frontend)
**Best for:** Simple setup, no backend required

#### Setup Steps:
1. **Sign up for EmailJS**
   - Go to [emailjs.com](https://www.emailjs.com/)
   - Create a free account
   - Verify your email

2. **Install EmailJS**
   ```bash
   npm install @emailjs/browser
   ```

3. **Configure EmailJS**
   - Create an email service (Gmail, Outlook, etc.)
   - Create an email template
   - Get your service ID, template ID, and user ID

4. **Update the email service**
   ```javascript
   // In src/utils/emailService.js
   import emailjs from '@emailjs/browser';

   export const sendBookingConfirmationEmail = async (bookingData, userEmail) => {
     try {
       const templateParams = {
         to_email: userEmail,
         booking_number: bookingData.bookingNumber,
         flight_number: bookingData.flightNumber,
         origin: bookingData.origin,
         destination: bookingData.destination,
         departure_date: new Date(bookingData.departureDate).toLocaleDateString(),
         passengers: bookingData.passengers,
         total_amount: `$${bookingData.totalAmount}`,
         // Add more parameters as needed
       };

       const result = await emailjs.send(
         'YOUR_SERVICE_ID', // Replace with your service ID
         'YOUR_TEMPLATE_ID', // Replace with your template ID
         templateParams,
         'YOUR_USER_ID' // Replace with your user ID
       );

       return { success: true, message: 'Email sent successfully' };
     } catch (error) {
       return { success: false, message: error.message };
     }
   };
   ```

### Option 2: Firebase Functions with SendGrid
**Best for:** Production applications, more control

#### Setup Steps:
1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase Functions**
   ```bash
   firebase init functions
   ```

3. **Install SendGrid**
   ```bash
   cd functions
   npm install @sendgrid/mail
   ```

4. **Create the email function**
   ```javascript
   // functions/index.js
   const functions = require('firebase-functions');
   const sgMail = require('@sendgrid/mail');
   
   sgMail.setApiKey(functions.config().sendgrid.key);
   
   exports.sendBookingEmail = functions.firestore
     .document('bookings/{bookingId}')
     .onCreate(async (snap, context) => {
       const booking = snap.data();
       
       const msg = {
         to: booking.userEmail,
         from: 'noreply@skylink.com',
         subject: `Booking Confirmation - ${booking.bookingNumber}`,
         html: generateEmailHTML(booking),
         text: generateEmailText(booking)
       };
       
       try {
         await sgMail.send(msg);
         console.log('Email sent successfully');
       } catch (error) {
         console.error('Email sending failed:', error);
       }
     });
   ```

5. **Deploy the function**
   ```bash
   firebase deploy --only functions
   ```

### Option 3: Custom Email Service
**Best for:** Full control over email delivery

#### Setup Steps:
1. **Set up a Node.js server**
2. **Install nodemailer**
   ```bash
   npm install nodemailer
   ```

3. **Create email endpoint**
   ```javascript
   // server/routes/email.js
   const nodemailer = require('nodemailer');
   
   const transporter = nodemailer.createTransporter({
     service: 'gmail',
     auth: {
       user: 'your-email@gmail.com',
       pass: 'your-app-password'
     }
   });
   
   app.post('/api/send-booking-email', async (req, res) => {
     const { bookingData, userEmail } = req.body;
     
     const mailOptions = {
       from: 'noreply@skylink.com',
       to: userEmail,
       subject: `Booking Confirmation - ${bookingData.bookingNumber}`,
       html: generateEmailHTML(bookingData),
       text: generateEmailText(bookingData)
     };
     
     try {
       await transporter.sendMail(mailOptions);
       res.json({ success: true });
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   ```

## Testing Email Functionality

### Current Testing
1. **Go to the Bookings page** (`/my-bookings`)
2. **Click "Test Email Service"** in the debug section
3. **Check the browser console** for email content
4. **Create a real booking** to test the full flow

### Testing with Real Email
1. **Set up one of the email services above**
2. **Update the email service configuration**
3. **Test with a real email address**
4. **Check your email inbox** for confirmations

## Email Template Examples

### HTML Template (EmailJS)
```html
<!DOCTYPE html>
<html>
<head>
  <title>Booking Confirmation</title>
</head>
<body>
  <h1>SkyLink Airlines - Booking Confirmation</h1>
  <p>Hello,</p>
  <p>Your flight has been successfully booked!</p>
  
  <h2>Booking Details</h2>
  <p><strong>Booking Number:</strong> {{booking_number}}</p>
  <p><strong>Flight Number:</strong> {{flight_number}}</p>
  <p><strong>Route:</strong> {{origin}} to {{destination}}</p>
  <p><strong>Departure Date:</strong> {{departure_date}}</p>
  <p><strong>Passengers:</strong> {{passengers}}</p>
  <p><strong>Total Amount:</strong> {{total_amount}}</p>
  
  <p>Thank you for choosing SkyLink Airlines!</p>
</body>
</html>
```

### SendGrid Template
```javascript
const generateEmailHTML = (booking) => `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Booking Confirmation</title>
    <style>
      body { font-family: Arial, sans-serif; }
      .header { background: #667eea; color: white; padding: 20px; }
      .content { padding: 20px; }
      .footer { background: #333; color: white; padding: 20px; }
    </style>
  </head>
  <body>
    <div class="header">
      <h1>✈️ SkyLink Airlines</h1>
      <h2>Booking Confirmation</h2>
    </div>
    
    <div class="content">
      <h3>Booking Information</h3>
      <p><strong>Booking Number:</strong> ${booking.bookingNumber}</p>
      <p><strong>Flight Number:</strong> ${booking.flightNumber}</p>
      <p><strong>Route:</strong> ${booking.origin} → ${booking.destination}</p>
      <p><strong>Departure Date:</strong> ${new Date(booking.departureDate).toLocaleDateString()}</p>
      <p><strong>Passengers:</strong> ${booking.passengers}</p>
      <p><strong>Total Amount:</strong> $${booking.totalAmount}</p>
    </div>
    
    <div class="footer">
      <p>Thank you for choosing SkyLink Airlines!</p>
    </div>
  </body>
  </html>
`;
```

## Environment Variables

### For EmailJS
```javascript
// .env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_USER_ID=your_user_id
```

### For SendGrid
```javascript
// Firebase Functions config
firebase functions:config:set sendgrid.key="your_sendgrid_api_key"
```

## Troubleshooting

### Common Issues:
1. **Email not sending**: Check API keys and service configuration
2. **Template variables not working**: Ensure variable names match exactly
3. **Spam folder**: Add proper authentication and SPF records
4. **Rate limiting**: Implement proper error handling and retry logic

### Debug Steps:
1. **Check browser console** for error messages
2. **Verify email service configuration**
3. **Test with a simple email first**
4. **Check email service logs**

## Security Considerations

1. **API Keys**: Never expose API keys in client-side code
2. **Email Validation**: Validate email addresses before sending
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **Authentication**: Ensure only authenticated users can trigger emails

## Next Steps

1. **Choose an email service** based on your needs
2. **Set up the service** following the guide above
3. **Update the email service configuration**
4. **Test thoroughly** with real email addresses
5. **Deploy to production** when ready

## Support

For questions or issues:
- Check the email service documentation
- Review the browser console for errors
- Test with the debug buttons in the app
- Contact support if needed 