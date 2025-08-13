# EmailJS Setup Guide for SkyLink Airlines

This guide will help you set up real email sending using EmailJS for booking confirmations and cancellations.

## 🚀 Quick Setup

### 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### 2. Create Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Connect your email account
5. Note down your **Service ID** (e.g., `service_abc123`)

### 3. Create Email Templates

#### Booking Confirmation Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Name it: `booking_confirmation_template`
4. Use this HTML template:

```html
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
                <p><strong>Booking Number:</strong> {{booking_number}}</p>
                <p><strong>Status:</strong> <span class="status-confirmed">{{status}}</span></p>
                <p><strong>Flight Number:</strong> {{flight_number}}</p>
                
                <div class="flight-route">
                    <div class="route-point">
                        <h4>{{origin}}</h4>
                        <p>Departure</p>
                    </div>
                    <div class="route-line">✈️</div>
                    <div class="route-point">
                        <h4>{{destination}}</h4>
                        <p>Arrival</p>
                    </div>
                </div>
                
                <p><strong>Departure Date:</strong> {{departure_date}}</p>
                <p><strong>Return Date:</strong> {{return_date}}</p>
                <p><strong>Passengers:</strong> {{passengers}}</p>
                <p><strong>Cabin Class:</strong> {{cabin_class}}</p>
                <p><strong>Total Amount:</strong> <span class="total-price">{{total_amount}}</span></p>
                <p><strong>Seat Numbers:</strong> {{seat_numbers}}</p>
                <p><strong>Passenger Details:</strong> {{passenger_details}}</p>
                <p><strong>Special Requests:</strong> {{special_requests}}</p>
                <p><strong>Booking Date:</strong> {{booking_date}}</p>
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
```

#### Cancellation Template
1. Create another template named: `booking_cancellation_template`
2. Use this HTML template:

```html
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
                <p><strong>Booking Number:</strong> {{booking_number}}</p>
                <p><strong>Status:</strong> <span class="status-cancelled">Cancelled</span></p>
                <p><strong>Flight Number:</strong> {{flight_number}}</p>
                <p><strong>Route:</strong> {{origin}} to {{destination}}</p>
                <p><strong>Departure Date:</strong> {{departure_date}}</p>
                <p><strong>Original Amount:</strong> {{total_amount}}</p>
                <p><strong>Refund Amount:</strong> <span class="refund-amount">{{refund_amount}}</span></p>
                <p><strong>Cancellation Reason:</strong> {{cancellation_reason}}</p>
                <p><strong>Cancellation Date:</strong> {{cancellation_date}}</p>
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
```

### 4. Get Your Credentials
1. **User ID**: Found in EmailJS dashboard under Account → API Keys
2. **Service ID**: From step 2 (e.g., `service_abc123`)
3. **Template IDs**: From step 3 (e.g., `booking_confirmation_template`, `booking_cancellation_template`)

### 5. Update Your Code
Replace the placeholder values in `src/utils/emailService.js`:

```javascript
const EMAILJS_CONFIG = {
  serviceId: 'your_actual_service_id', // e.g., 'service_abc123'
  templateId: 'booking_confirmation_template',
  userId: 'your_actual_user_id', // e.g., 'user_xyz789'
  cancellationTemplateId: 'booking_cancellation_template'
};
```

## 🔧 Configuration Options

### EmailJS Plan Limits
- **Free Plan**: 200 emails/month
- **Starter Plan**: 1,000 emails/month ($15/month)
- **Professional Plan**: 10,000 emails/month ($35/month)

### Email Service Providers
- **Gmail**: Easy setup, good for testing
- **Outlook**: Microsoft email service
- **Custom SMTP**: Your own email server
- **SendGrid**: Professional email service

## 🧪 Testing

### 1. Test Email Service
1. Go to your app's Bookings page
2. Look for "Test Email Service" button
3. Click it to send a test email
4. Check your email inbox

### 2. Test Real Booking
1. Book a flight through the app
2. Check your email for confirmation
3. Cancel a booking
4. Check your email for cancellation notice

## 🚨 Troubleshooting

### Common Issues

#### 1. "EmailJS not initialized"
- Check if your User ID is correct
- Ensure EmailJS is properly imported

#### 2. "Service not found"
- Verify your Service ID is correct
- Check if the email service is active

#### 3. "Template not found"
- Verify your Template ID is correct
- Check if the template is published

#### 4. "Rate limit exceeded"
- Upgrade your EmailJS plan
- Check your monthly email usage

### Debug Steps
1. Open browser console
2. Look for EmailJS error messages
3. Check EmailJS dashboard for delivery status
4. Verify all credentials are correct

## 🔒 Security Best Practices

### 1. Environment Variables
Store your EmailJS credentials in environment variables:

```javascript
const EMAILJS_CONFIG = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  userId: process.env.REACT_APP_EMAILJS_USER_ID,
  cancellationTemplateId: process.env.REACT_APP_EMAILJS_CANCELLATION_TEMPLATE_ID
};
```

### 2. Template Validation
- Always validate email templates
- Test with different data scenarios
- Ensure proper error handling

### 3. Rate Limiting
- Monitor email sending rates
- Implement proper error handling
- Consider fallback mechanisms

## 📧 Email Templates Variables

### Booking Confirmation Variables
- `{{to_email}}` - Recipient email
- `{{booking_number}}` - Unique booking number
- `{{flight_number}}` - Flight number
- `{{origin}}` - Departure city
- `{{destination}}` - Arrival city
- `{{departure_date}}` - Departure date
- `{{return_date}}` - Return date (if applicable)
- `{{passengers}}` - Number of passengers
- `{{cabin_class}}` - Cabin class
- `{{total_amount}}` - Total price
- `{{status}}` - Booking status
- `{{seat_numbers}}` - Assigned seats
- `{{passenger_details}}` - Passenger names
- `{{special_requests}}` - Special requests
- `{{booking_date}}` - Booking date
- `{{user_name}}` - Customer name

### Cancellation Variables
- `{{to_email}}` - Recipient email
- `{{booking_number}}` - Booking number
- `{{flight_number}}` - Flight number
- `{{origin}}` - Departure city
- `{{destination}}` - Arrival city
- `{{departure_date}}` - Departure date
- `{{total_amount}}` - Original amount
- `{{refund_amount}}` - Refund amount
- `{{cancellation_reason}}` - Reason for cancellation
- `{{cancellation_date}}` - Cancellation date
- `{{user_name}}` - Customer name

## 🎯 Next Steps

1. **Set up EmailJS account** and get your credentials
2. **Create email templates** using the provided HTML
3. **Update the configuration** in your code
4. **Test the email functionality**
5. **Monitor email delivery** in EmailJS dashboard

Your email system will now send real emails for booking confirmations and cancellations! 🚀 