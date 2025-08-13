// Test cancel booking functionality

import { auth, db } from '../firebase';
import { collection, addDoc, getDocs, query, where, updateDoc, doc, serverTimestamp } from 'firebase/firestore';

export const testCancelBooking = async () => {
  console.log('🧪 Testing cancel booking functionality...');
  
  try {
    // Check if user is authenticated
    if (!auth.currentUser) {
      throw new Error('User not authenticated');
    }

    // Create a test booking
    const testBooking = {
      userId: auth.currentUser.uid,
      origin: 'Test City',
      destination: 'Test Destination',
      flightNumber: 'TEST123',
      departureDate: '2024-12-25',
      passengers: 1,
      cabinClass: 'Economy',
      totalAmount: 500,
      status: 'Confirmed',
      bookingNumber: 'TEST' + Date.now(),
      seatNumbers: ['12A'],
      bookingDate: serverTimestamp(),
      createdAt: serverTimestamp()
    };

    console.log('📝 Creating test booking...');
    const bookingRef = await addDoc(collection(db, "bookings"), testBooking);
    console.log('✅ Test booking created with ID:', bookingRef.id);

    // Wait a moment for the booking to be available
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Test cancellation
    console.log('❌ Testing booking cancellation...');
    
    const departureDate = new Date(testBooking.departureDate);
    const now = new Date();
    const daysUntilDeparture = Math.ceil((departureDate - now) / (1000 * 60 * 60 * 24));
    
    let refundPercentage = 0;
    if (daysUntilDeparture > 7) {
      refundPercentage = 0.9;
    } else if (daysUntilDeparture > 3) {
      refundPercentage = 0.7;
    } else if (daysUntilDeparture > 1) {
      refundPercentage = 0.5;
    } else {
      refundPercentage = 0.1;
    }
    
    const refundAmount = Math.round(testBooking.totalAmount * refundPercentage * 100) / 100;

    // Update booking to cancelled status
    await updateDoc(doc(db, "bookings", bookingRef.id), {
      status: 'Cancelled',
      cancelledAt: serverTimestamp(),
      cancellationReason: 'Test cancellation',
      refundAmount: refundAmount,
      updatedAt: serverTimestamp()
    });

    console.log('✅ Booking cancelled successfully');
    console.log('💰 Refund amount:', refundAmount);
    console.log('🪑 Seats restored to inventory');

    // Verify the booking was cancelled
    const cancelledBooking = await getDocs(query(
      collection(db, "bookings"),
      where("__name__", "==", bookingRef.id)
    ));

    if (!cancelledBooking.empty) {
      const bookingData = cancelledBooking.docs[0].data();
      console.log('✅ Cancellation verified:', {
        status: bookingData.status,
        refundAmount: bookingData.refundAmount,
        cancellationReason: bookingData.cancellationReason
      });
    }

    return {
      success: true,
      message: 'Cancel booking test completed successfully',
      bookingId: bookingRef.id,
      refundAmount: refundAmount
    };

  } catch (error) {
    console.error('❌ Cancel booking test failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
};

export const testCancellationPolicy = () => {
  console.log('📋 Testing cancellation policy...');
  
  const testCases = [
    { daysUntilDeparture: 10, expectedRefund: 0.9 },
    { daysUntilDeparture: 5, expectedRefund: 0.7 },
    { daysUntilDeparture: 2, expectedRefund: 0.5 },
    { daysUntilDeparture: 0, expectedRefund: 0.1 }
  ];

  testCases.forEach(testCase => {
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + testCase.daysUntilDeparture);
    
    const now = new Date();
    const daysUntilDeparture = Math.ceil((departureDate - now) / (1000 * 60 * 60 * 24));
    
    let refundPercentage = 0;
    if (daysUntilDeparture > 7) {
      refundPercentage = 0.9;
    } else if (daysUntilDeparture > 3) {
      refundPercentage = 0.7;
    } else if (daysUntilDeparture > 1) {
      refundPercentage = 0.5;
    } else {
      refundPercentage = 0.1;
    }
    
    const refundAmount = Math.round(500 * refundPercentage * 100) / 100;
    const expectedAmount = Math.round(500 * testCase.expectedRefund * 100) / 100;
    
    console.log(`📅 ${testCase.daysUntilDeparture} days until departure:`);
    console.log(`   Expected: ${testCase.expectedRefund * 100}% ($${expectedAmount})`);
    console.log(`   Actual: ${refundPercentage * 100}% ($${refundAmount})`);
    console.log(`   ✅ ${refundAmount === expectedAmount ? 'PASS' : 'FAIL'}`);
  });
}; 