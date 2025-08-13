import { collection, getDocs, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const testFirebaseConnection = async () => {
  console.log('🧪 Testing Firebase connection...');
  
  try {
    // Test 1: Check if we can access the database
    console.log('📊 Testing database access...');
    const testCollection = collection(db, 'test');
    console.log('✅ Database access successful');
    
    // Test 2: Try to read from users collection
    console.log('👥 Testing users collection read...');
    try {
      const usersSnapshot = await getDocs(collection(db, 'users'));
      console.log('✅ Users collection read successful:', usersSnapshot.size, 'documents');
    } catch (error) {
      console.error('❌ Users collection read failed:', error.message);
    }
    
    // Test 3: Try to read from bookings collection
    console.log('📋 Testing bookings collection read...');
    try {
      const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
      console.log('✅ Bookings collection read successful:', bookingsSnapshot.size, 'documents');
    } catch (error) {
      console.error('❌ Bookings collection read failed:', error.message);
    }
    
    // Test 4: Try to create a test document
    console.log('✍️ Testing write permission...');
    try {
      const testDoc = await addDoc(collection(db, 'test'), {
        test: true,
        timestamp: new Date(),
        message: 'Firebase connection test'
      });
      console.log('✅ Write permission successful, document ID:', testDoc.id);
      
      // Clean up test document
      await deleteDoc(testDoc);
      console.log('✅ Test document cleaned up');
    } catch (error) {
      console.error('❌ Write permission failed:', error.message);
    }
    
    console.log('🎉 Firebase connection test completed');
    return { success: true };
    
  } catch (error) {
    console.error('❌ Firebase connection test failed:', error);
    return { success: false, error: error.message };
  }
};

export const checkCollectionAccess = async (collectionName) => {
  try {
    console.log(`🔍 Checking access to ${collectionName} collection...`);
    const snapshot = await getDocs(collection(db, collectionName));
    console.log(`✅ ${collectionName} collection accessible:`, snapshot.size, 'documents');
    return { success: true, count: snapshot.size };
  } catch (error) {
    console.error(`❌ ${collectionName} collection access failed:`, error.message);
    return { success: false, error: error.message };
  }
}; 