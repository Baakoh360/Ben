// Test authentication utilities

import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export const testFirebaseConnection = async () => {
  try {
    console.log('Testing Firebase connection...');
    
    // Try to access Firebase Auth
    if (!auth) {
      throw new Error('Firebase Auth not initialized');
    }
    
    console.log('Firebase Auth is properly initialized');
    return { success: true, message: 'Firebase connection is working' };
  } catch (error) {
    console.error('Firebase connection test failed:', error);
    return { success: false, message: error.message };
  }
};

export const createTestUser = async () => {
  try {
    const testEmail = 'test@skylink.com';
    const testPassword = 'test123456';
    
    console.log('Creating test user...');
    
    // Try to create a test user
    const userCredential = await createUserWithEmailAndPassword(auth, testEmail, testPassword);
    console.log('Test user created successfully:', userCredential.user.email);
    
    return {
      success: true,
      email: testEmail,
      password: testPassword,
      message: 'Test user created successfully'
    };
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      console.log('Test user already exists, trying to sign in...');
      
      // Try to sign in with existing test user
      try {
        const userCredential = await signInWithEmailAndPassword(auth, 'test@skylink.com', 'test123456');
        console.log('Test user sign in successful');
        
        return {
          success: true,
          email: 'test@skylink.com',
          password: 'test123456',
          message: 'Test user already exists and can be used for login'
        };
      } catch (signInError) {
        console.error('Test user sign in failed:', signInError);
        return {
          success: false,
          message: 'Test user exists but password is incorrect'
        };
      }
    }
    
    console.error('Test user creation failed:', error);
    return {
      success: false,
      message: error.message
    };
  }
};

export const getTestCredentials = () => {
  return {
    email: 'test@skylink.com',
    password: 'test123456'
  };
}; 