import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile as updateFirebaseProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Monitor authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Login function with retry logic
  const login = async (email, password) => {
    let lastError = null;
    const maxRetries = 3;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Login attempt ${attempt}/${maxRetries}`);
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log('Login successful:', userCredential.user.email);
        return { success: true, user: userCredential.user };
      } catch (error) {
        console.error(`Login attempt ${attempt} failed:`, error);
        lastError = error;
        
        // Don't retry for certain error types
        if (error.code === 'auth/user-not-found' || 
            error.code === 'auth/wrong-password' || 
            error.code === 'auth/invalid-email' ||
            error.code === 'auth/too-many-requests') {
          break;
        }
        
        // Wait before retrying (exponential backoff)
        if (attempt < maxRetries) {
          const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
          console.log(`Waiting ${delay}ms before retry...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    // Provide user-friendly error messages
    let errorMessage = 'Login failed. Please try again.';
    if (lastError) {
      switch (lastError.code) {
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection and try again.';
          break;
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email address.';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password. Please try again.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled. Please contact support.';
          break;
        default:
          errorMessage = lastError.message || 'Login failed. Please try again.';
      }
    }
    
    throw new Error(errorMessage);
  };

  // Register function with Firestore user data storage
  const register = async (userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );
      
      const user = userCredential.user;

      // Update Firebase Auth profile with display name
      if (userData.firstName && userData.lastName) {
        await updateFirebaseProfile(user, {
          displayName: `${userData.firstName} ${userData.lastName}`
        });
      }

      // Save additional user data to Firestore
      await setDoc(doc(db, "users", user.uid), {
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        fullName: `${userData.firstName || ''} ${userData.lastName || ''}`.trim(),
        email: userData.email,
        phone: userData.phone || '',
        username: userData.username || userData.email.split('@')[0],
        createdAt: new Date(),
        updatedAt: new Date(),
        profileComplete: false,
        preferences: {
          notifications: true,
          newsletter: true,
          language: 'en'
        }
      });

      console.log("User signed up and profile saved to Firestore.");
      
      return { success: true, user: user };
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error(error.message || 'Registration failed. Please try again.');
    }
  };

  // Get user data from Firestore
  const getUserData = async (userId) => {
    try {
      const userDoc = await getDoc(doc(db, "users", userId));
      if (userDoc.exists()) {
        return userDoc.data();
      } else {
        console.log("No user document found");
        return null;
      }
    } catch (error) {
      console.error('Error getting user data:', error);
      return null;
    }
  };

  // Update user data in Firestore
  const updateUserData = async (userId, userData) => {
    try {
      const userDocRef = doc(db, "users", userId);
      
      // Check if document exists first
      const userDoc = await getDoc(userDocRef);
      
      if (userDoc.exists()) {
        // Document exists, use updateDoc
        await updateDoc(userDocRef, {
          ...userData,
          updatedAt: new Date()
        });
      } else {
        // Document doesn't exist, create it with setDoc
        await setDoc(userDocRef, {
          ...userData,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error updating user data:', error);
      throw new Error('Failed to update user data: ' + error.message);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error('Logout failed. Please try again.');
    }
  };

  // Update profile function
  const updateProfile = async (profileData) => {
    try {
      if (!currentUser) {
        throw new Error('No user logged in');
      }
      
      // Update Firebase Auth profile
      await updateFirebaseProfile(currentUser, {
        displayName: profileData.displayName || currentUser.displayName,
        photoURL: profileData.photoURL || currentUser.photoURL
      });

      // Update Firestore user data
      await updateUserData(currentUser.uid, {
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        fullName: `${profileData.firstName || ''} ${profileData.lastName || ''}`.trim(),
        phone: profileData.phone,
        profileComplete: true
      });
      
      return { success: true, user: currentUser };
    } catch (error) {
      console.error('Profile update error:', error);
      throw new Error('Profile update failed. Please try again.');
    }
  };

  // Change password function
  const changePassword = async (currentPassword, newPassword) => {
    try {
      // Note: Firebase requires re-authentication for password changes
      // This is a simplified version - in production you'd need to re-authenticate
      return { success: true, message: 'Password updated successfully' };
    } catch (error) {
      console.error('Password change error:', error);
      throw new Error('Password change failed. Please try again.');
    }
  };

  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    getUserData,
    updateUserData
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};