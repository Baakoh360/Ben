# Booking Troubleshooting Guide

## 🚨 Common Booking Issues and Solutions

### 1. **"Permission denied" Error**

**Symptoms:**
- Console shows: `FirebaseError: Missing or insufficient permissions`
- Alert: "Permission denied. Please check your Firebase rules or try logging in again."

**Solutions:**

#### A. Check Firebase Rules
1. Go to Firebase Console → Firestore Database → Rules
2. Replace with these simplified rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Allow all authenticated users to read and write bookings
    match /bookings/{bookingId} {
      allow read, write: if request.auth != null;
    }

    // Allow all authenticated users to read and write users
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }

    // Allow all authenticated users to read flights
    match /flights/{flightId} {
      allow read: if request.auth != null;
      allow write: if false;
    }

    // Allow all authenticated users to read sample flights
    match /sampleFlights/{flightId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

#### B. Check Authentication Status
1. Open browser console (F12)
2. Check if user is logged in:
```javascript
// In console, run:
console.log('Current user:', firebase.auth().currentUser);
```

### 2. **"Firebase is temporarily unavailable" Error**

**Symptoms:**
- Console shows: `FirebaseError: The service is currently unavailable`
- Network connectivity issues

**Solutions:**

#### A. Check Network Connection
1. Ensure stable internet connection
2. Try refreshing the page
3. Check if Firebase services are up: https://status.firebase.google.com/

#### B. Retry Mechanism
The app includes automatic retry logic, but you can manually retry:
1. Refresh the page
2. Try booking again
3. Check browser console for detailed error messages

### 3. **"No flights available" Error**

**Symptoms:**
- No flights appear in search results
- "No flights found" message

**Solutions:**

#### A. Add Sample Flights
1. Go to the flights page (`/flights`)
2. Click "Add Sample Flights" button
3. Wait for confirmation message
4. Try searching again

#### B. Check Flight Data
1. Open browser console
2. Check if flights are loaded:
```javascript
// In console, run:
console.log('All flights:', window.flightsData);
```

### 4. **"User not logged in" Error**

**Symptoms:**
- Alert: "Please log in to book a flight"
- Redirected to login page

**Solutions:**

#### A. Login Process
1. Go to `/login` page
2. Create account or sign in
3. Verify email if required
4. Try booking again

#### B. Check Authentication State
1. Open browser console
2. Check authentication status:
```javascript
// In console, run:
console.log('Auth state:', firebase.auth().currentUser);
```

### 5. **"Email sending failed" Error**

**Symptoms:**
- Booking saves but email fails
- Console shows email service errors

**Solutions:**

#### A. Check EmailJS Configuration
1. Verify EmailJS credentials in `src/utils/emailService.js`
2. Check if EmailJS service is properly set up
3. Email will still work as mock service for testing

#### B. Test Email Service
1. Go to Bookings page (`/my-bookings`)
2. Click "Test Email Service" button
3. Check console for email details

### 6. **"Booking form validation failed" Error**

**Symptoms:**
- Form doesn't submit
- Missing required fields

**Solutions:**

#### A. Complete All Required Fields
- First Name (all passengers)
- Last Name (all passengers)
- Date of Birth (all passengers)
- Passport Number (all passengers)
- Nationality (all passengers)
- Flight details (origin, destination, dates)

#### B. Check Form Validation
1. Ensure all required fields are filled
2. Check date formats (YYYY-MM-DD)
3. Verify passenger count matches form fields

## 🔧 Debug Steps

### Step 1: Check Console Errors
1. Open browser developer tools (F12)
2. Go to Console tab
3. Try to book a flight
4. Look for error messages
5. Note down any error codes or messages

### Step 2: Check Network Tab
1. Open browser developer tools (F12)
2. Go to Network tab
3. Try to book a flight
4. Look for failed requests to Firebase
5. Check response status codes

### Step 3: Test Firebase Connection
1. Open browser console
2. Run this test:
```javascript
// Test Firebase connection
import { db } from './src/firebase';
import { collection, getDocs } from 'firebase/firestore';

try {
  const snapshot = await getDocs(collection(db, "bookings"));
  console.log('✅ Firebase connection successful');
  console.log('Bookings count:', snapshot.size);
} catch (error) {
  console.error('❌ Firebase connection failed:', error);
}
```

### Step 4: Test Authentication
1. Open browser console
2. Run this test:
```javascript
// Test authentication
import { auth } from './src/firebase';

console.log('Current user:', auth.currentUser);
console.log('Auth state:', auth.currentUser ? 'Logged in' : 'Not logged in');
```

## 🛠️ Quick Fixes

### Fix 1: Reset Firebase Rules
1. Go to Firebase Console
2. Navigate to Firestore Database → Rules
3. Replace with simplified rules (see above)
4. Publish rules
5. Try booking again

### Fix 2: Clear Browser Cache
1. Open browser settings
2. Clear browsing data
3. Refresh the page
4. Try booking again

### Fix 3: Check Firebase Configuration
1. Verify `src/firebase.js` has correct config
2. Check if Firebase project is active
3. Ensure Firestore is enabled

### Fix 4: Test with Sample Data
1. Add sample flights using "Add Sample Flights" button
2. Create a test booking with minimal data
3. Check if booking saves to Firebase

## 📞 Support Information

### Error Reporting
When reporting issues, include:
1. **Error message** from console
2. **Steps to reproduce** the issue
3. **Browser and version** (Chrome, Firefox, etc.)
4. **Network status** (WiFi, mobile data)
5. **Authentication status** (logged in/out)

### Common Error Codes
- `permission-denied`: Firebase rules issue
- `unavailable`: Network/Firebase service issue
- `not-found`: Resource doesn't exist
- `already-exists`: Duplicate resource
- `invalid-argument`: Bad data format

### Testing Checklist
- [ ] User is logged in
- [ ] Firebase rules are correct
- [ ] Network connection is stable
- [ ] Sample flights are added
- [ ] All required fields are filled
- [ ] Date formats are correct
- [ ] Console shows no errors

## 🎯 Quick Test

Try this quick test to verify booking functionality:

1. **Login**: Ensure you're logged in
2. **Add Flights**: Click "Add Sample Flights"
3. **Search**: Search for flights (e.g., "New York" to "London")
4. **Book**: Click "Book Now" on a flight
5. **Fill Form**: Complete passenger details
6. **Submit**: Click "Confirm Booking"
7. **Check**: Verify booking appears in "My Bookings"

If any step fails, check the console for specific error messages and refer to the solutions above. 