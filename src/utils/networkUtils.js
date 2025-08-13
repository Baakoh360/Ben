// Network and Firebase connection utilities

export const checkNetworkConnectivity = async () => {
  try {
    // Check basic internet connectivity
    const response = await fetch('https://www.google.com/favicon.ico', {
      method: 'HEAD',
      mode: 'no-cors',
      cache: 'no-cache'
    });
    return true;
  } catch (error) {
    console.error('Network connectivity check failed:', error);
    return false;
  }
};

export const checkFirebaseConnection = async () => {
  try {
    // Try to access Firebase Auth
    const { getAuth } = await import('firebase/auth');
    const auth = getAuth();
    
    // Check if Firebase is properly initialized
    if (!auth) {
      throw new Error('Firebase Auth not initialized');
    }
    
    return true;
  } catch (error) {
    console.error('Firebase connection check failed:', error);
    return false;
  }
};

export const getNetworkStatus = () => {
  if (!navigator.onLine) {
    return {
      online: false,
      message: 'You are currently offline. Please check your internet connection.'
    };
  }
  
  return {
    online: true,
    message: 'Network connection is available.'
  };
};

export const showNetworkError = (error) => {
  if (error.code === 'auth/network-request-failed') {
    return {
      title: 'Network Error',
      message: 'Unable to connect to authentication servers. Please check your internet connection and try again.',
      type: 'network'
    };
  }
  
  return {
    title: 'Authentication Error',
    message: error.message || 'An unexpected error occurred. Please try again.',
    type: 'auth'
  };
}; 