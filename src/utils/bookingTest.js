// Booking test utilities for debugging

import { auth, db } from '../firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';

// Test booking creation
export const testBookingCreation = async () => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No user logged in');
    }

    console.log('🧪 Testing booking creation...');
    console.log('Current user:', currentUser.email);

    const testBooking = {
      userId: currentUser.uid,
      flightNumber: 'TEST123',
      origin: 'Test Origin',
      destination: 'Test Destination',
      departureDate: '2024-12-25',
      returnDate: '2024-12-30',
      passengers: 1,
      cabinClass: 'Economy',
      totalAmount: 100,
      passengerDetails: [{
        firstName: 'Test',
        lastName: 'User',
        dateOfBirth: '1990-01-01',
        passportNumber: 'TEST123456',
        nationality: 'Test'
      }],
      specialRequests: 'Test booking',
      status: 'Confirmed',
      bookingDate: new Date().toISOString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    console.log('Test booking data:', testBooking);

    const docRef = await addDoc(collection(db, "bookings"), testBooking);
    console.log('✅ Test booking created with ID:', docRef.id);

    return {
      success: true,
      bookingId: docRef.id,
      message: 'Test booking created successfully'
    };

  } catch (error) {
    console.error('❌ Test booking creation failed:', error);
    return {
      success: false,
      error: error.message,
      code: error.code
    };
  }
};

// Test booking retrieval
export const testBookingRetrieval = async () => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No user logged in');
    }

    console.log('🧪 Testing booking retrieval...');

    const q = query(
      collection(db, "bookings"),
      where("userId", "==", currentUser.uid)
    );

    const snapshot = await getDocs(q);
    const bookings = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    console.log('✅ Retrieved bookings:', bookings.length);
    console.log('Bookings:', bookings);

    return {
      success: true,
      count: bookings.length,
      bookings: bookings
    };

  } catch (error) {
    console.error('❌ Test booking retrieval failed:', error);
    return {
      success: false,
      error: error.message,
      code: error.code
    };
  }
};

// Test Firebase rules
export const testFirebaseRules = async () => {
  try {
    console.log('🧪 Testing Firebase rules...');

    // Test read access
    const snapshot = await getDocs(collection(db, "bookings"));
    console.log('✅ Read access: OK');

    // Test write access (will fail if rules are too restrictive)
    const testDoc = {
      test: true,
      timestamp: new Date()
    };

    const docRef = await addDoc(collection(db, "bookings"), testDoc);
    console.log('✅ Write access: OK');
    console.log('Test document created:', docRef.id);

    return {
      success: true,
      readAccess: true,
      writeAccess: true,
      message: 'Firebase rules test passed'
    };

  } catch (error) {
    console.error('❌ Firebase rules test failed:', error);
    return {
      success: false,
      error: error.message,
      code: error.code,
      readAccess: error.code !== 'permission-denied',
      writeAccess: false
    };
  }
};

// Test authentication
export const testAuthentication = () => {
  try {
    const currentUser = auth.currentUser;
    
    if (currentUser) {
      console.log('✅ User is authenticated');
      console.log('User email:', currentUser.email);
      console.log('User ID:', currentUser.uid);
      
      return {
        success: true,
        authenticated: true,
        email: currentUser.email,
        uid: currentUser.uid
      };
    } else {
      console.log('❌ User is not authenticated');
      
      return {
        success: false,
        authenticated: false,
        message: 'No user logged in'
      };
    }
  } catch (error) {
    console.error('❌ Authentication test failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Comprehensive booking test
export const runBookingTest = async () => {
  console.log('🚀 Starting comprehensive booking test...');
  
  const results = {
    authentication: testAuthentication(),
    firebaseRules: await testFirebaseRules(),
    bookingCreation: await testBookingCreation(),
    bookingRetrieval: await testBookingRetrieval()
  };

  console.log('📊 Test Results:', results);

  // Summary
  const allPassed = Object.values(results).every(result => result.success);
  
  if (allPassed) {
    console.log('✅ All tests passed! Booking system is working correctly.');
    alert('✅ All booking tests passed! Your booking system is working correctly.');
  } else {
    console.log('❌ Some tests failed. Check the results above for details.');
    alert('❌ Some booking tests failed. Check the console for details.');
  }

  return results;
};

// Quick diagnostic
export const quickDiagnostic = async () => {
  console.log('🔍 Running quick diagnostic...');
  
  const authResult = testAuthentication();
  
  if (!authResult.authenticated) {
    console.log('❌ User not authenticated - this is likely the issue');
    alert('❌ User not authenticated. Please log in first.');
    return { issue: 'authentication' };
  }

  try {
    const rulesResult = await testFirebaseRules();
    
    if (!rulesResult.success) {
      console.log('❌ Firebase rules issue detected');
      alert('❌ Firebase rules issue detected. Check your Firebase console rules.');
      return { issue: 'firebase_rules' };
    }

    console.log('✅ Quick diagnostic passed');
    alert('✅ Quick diagnostic passed. Booking should work correctly.');
    return { issue: 'none' };

  } catch (error) {
    console.error('❌ Diagnostic failed:', error);
    alert(`❌ Diagnostic failed: ${error.message}`);
    return { issue: 'unknown', error: error.message };
  }
}; 