// Test booking utilities

import { auth, db } from '../firebase';
import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';

export const testBookingCreation = async () => {
  try {
    if (!auth.currentUser) {
      throw new Error('No user logged in');
    }

    console.log('Creating test booking for user:', auth.currentUser.uid);

    const testBooking = {
      userId: auth.currentUser.uid,
      flightNumber: 'TEST123',
      origin: 'New York',
      destination: 'Los Angeles',
      departureDate: '2024-02-15',
      returnDate: '2024-02-20',
      passengers: 2,
      cabinClass: 'Economy',
      totalAmount: 450,
      passengerDetails: [
        {
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: '1990-01-01',
          passportNumber: 'TEST123456',
          nationality: 'US'
        },
        {
          firstName: 'Jane',
          lastName: 'Doe',
          dateOfBirth: '1992-01-01',
          passportNumber: 'TEST789012',
          nationality: 'US'
        }
      ],
      specialRequests: 'Test booking for debugging',
      status: 'Confirmed',
      bookingDate: new Date().toISOString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      bookingNumber: 'TEST' + Date.now(),
      paymentStatus: 'Paid',
      seatNumbers: ['12A', '12B'],
      flightDetails: {
        aircraft: 'Boeing 737',
        terminal: 'Terminal 1',
        gate: 'A1',
        boardingTime: '30 minutes before departure'
      }
    };

    const docRef = await addDoc(collection(db, "bookings"), testBooking);
    console.log('Test booking created with ID:', docRef.id);

    return {
      success: true,
      bookingId: docRef.id,
      message: 'Test booking created successfully'
    };
  } catch (error) {
    console.error('Test booking creation failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
};

export const testBookingRetrieval = async () => {
  try {
    if (!auth.currentUser) {
      throw new Error('No user logged in');
    }

    console.log('Testing booking retrieval for user:', auth.currentUser.uid);

    // Test simple query first
    const simpleQuery = query(
      collection(db, "bookings"),
      where("userId", "==", auth.currentUser.uid)
    );

    const simpleSnapshot = await getDocs(simpleQuery);
    console.log('Simple query result:', simpleSnapshot.docs.length, 'bookings found');

    // Test with orderBy
    const orderedQuery = query(
      collection(db, "bookings"),
      where("userId", "==", auth.currentUser.uid),
      orderBy("bookingDate", "desc")
    );

    const orderedSnapshot = await getDocs(orderedQuery);
    console.log('Ordered query result:', orderedSnapshot.docs.length, 'bookings found');

    const bookings = orderedSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    console.log('Retrieved bookings:', bookings);

    return {
      success: true,
      bookings: bookings,
      count: bookings.length,
      message: `Successfully retrieved ${bookings.length} bookings`
    };
  } catch (error) {
    console.error('Test booking retrieval failed:', error);
    return {
      success: false,
      message: error.message,
      code: error.code
    };
  }
};

export const testFirebaseRules = async () => {
  try {
    if (!auth.currentUser) {
      throw new Error('No user logged in');
    }

    console.log('Testing Firebase rules for user:', auth.currentUser.uid);

    // Test read access
    const readTest = await testBookingRetrieval();
    console.log('Read test result:', readTest);

    // Test write access
    const writeTest = await testBookingCreation();
    console.log('Write test result:', writeTest);

    return {
      success: readTest.success && writeTest.success,
      readTest,
      writeTest,
      message: `Read: ${readTest.success ? 'OK' : 'FAILED'}, Write: ${writeTest.success ? 'OK' : 'FAILED'}`
    };
  } catch (error) {
    console.error('Firebase rules test failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
}; 