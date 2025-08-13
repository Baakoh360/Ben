// src/pages/Login.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getNetworkStatus, checkNetworkConnectivity } from '../../utils/networkUtils';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: ''
  });
  const [isLogin, setIsLogin] = useState(true);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  // Clear errors when form data changes
  useEffect(() => {
    const newErrors = {};
    if (formData.email && !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (formData.password && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!isLogin && formData.firstName && formData.firstName.length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }
    if (!isLogin && formData.lastName && formData.lastName.length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }
    setErrors(newErrors);
  }, [formData, isLogin]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      // Check network connectivity first
      const networkStatus = getNetworkStatus();
      if (!networkStatus.online) {
        throw new Error(networkStatus.message);
      }

      // Test internet connectivity
      const isConnected = await checkNetworkConnectivity();
      if (!isConnected) {
        throw new Error('Unable to connect to the internet. Please check your connection and try again.');
      }

      console.log('Network check passed, attempting authentication...');
      
      if (isLogin) {
        console.log('Logging in with:', formData.email);
        const result = await login(formData.email, formData.password);
        if (result.success) {
          console.log('Login successful, navigating to home');
          navigate('/');
        }
      } else {
        console.log('Registering new user:', formData.email);
        const result = await register({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone
        });
        if (result.success) {
          console.log('Registration successful, navigating to home');
          navigate('/');
        }
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    setErrors({});
    
    try {
      // Use the test credentials
      const result = await login('test@skylink.com', 'test123456');
      if (result.success) {
        navigate('/');
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestConnection = async () => {
    try {
      const { testFirebaseConnection, createTestUser } = await import('../../utils/testAuth');
      
      console.log('Testing Firebase connection...');
      const connectionTest = await testFirebaseConnection();
      console.log('Connection test result:', connectionTest);
      
      if (connectionTest.success) {
        console.log('Creating test user...');
        const userTest = await createTestUser();
        console.log('User test result:', userTest);
        
        if (userTest.success) {
          alert(`✅ Firebase connection working!\n\nTest user created:\nEmail: ${userTest.email}\nPassword: ${userTest.password}\n\nYou can now use these credentials to log in.`);
        } else {
          alert(`⚠️ Firebase connected but user creation failed:\n${userTest.message}`);
        }
      } else {
        alert(`❌ Firebase connection failed:\n${connectionTest.message}`);
      }
    } catch (error) {
      console.error('Test connection error:', error);
      alert(`❌ Test failed: ${error.message}`);
    }
  };

  return (
    <div className="login-container">
      <div className="login-hero">
        <div className="hero-content">
          <h1>Welcome to SkyLink</h1>
          <p>Your journey to the skies begins here. Experience seamless travel booking with our advanced platform.</p>
          <div className="hero-features">
            <div className="feature">
              <i className="fas fa-plane"></i>
              <span>Book Flights</span>
            </div>
            <div className="feature">
              <i className="fas fa-map-marker-alt"></i>
              <span>Explore Destinations</span>
            </div>
            <div className="feature">
              <i className="fas fa-crown"></i>
              <span>Premium Lounge</span>
            </div>
          </div>
        </div>
      </div>

      <div className="login-form-section">
        <div className="form-container">
          <div className="form-header">
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p>{isLogin ? 'Sign in to continue your journey' : 'Join SkyLink for exclusive travel experiences'}</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {!isLogin && (
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={errors.firstName ? 'error' : ''}
                    required={!isLogin}
                  />
                  {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={errors.lastName ? 'error' : ''}
                    required={!isLogin}
                  />
                  {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                </div>
              </div>
            )}

            {!isLogin && (
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number (Optional)"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            )}

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                required
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group password-group">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className={errors.password ? 'error' : ''}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`fas fa-${showPassword ? 'eye-slash' : 'eye'}`}></i>
              </button>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            {errors.general && (
              <div className="error-message">
                <i className="fas fa-exclamation-circle"></i>
                {errors.general}
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  {isLogin ? 'Signing In...' : 'Creating Account...'}
                </>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>

            <button type="button" className="demo-btn" onClick={handleDemoLogin} disabled={isLoading}>
              <i className="fas fa-rocket"></i>
              Try Demo Account
            </button>

            <button type="button" className="test-connection-btn" onClick={handleTestConnection} disabled={isLoading}>
              <i className="fas fa-wifi"></i>
              Test Connection
            </button>
          </form>

          <div className="form-footer">
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                className="toggle-mode-btn"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;