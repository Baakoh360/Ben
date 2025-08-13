const handleEditPic = () => {
    fileInputRef.current?.click();
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
    if (passwordError) setPasswordError('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (!passwordForm.currentPassword.trim()) {
      setPasswordError('Current password is required');
      return;
    }
    if (!passwordForm.newPassword.trim()) {
      setPasswordError('New password is required');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }
    
    setSuccess('Password changed successfully! 🔒');
    setShowPasswordModal(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordError('');
    
    setTimeout(() => setSuccess(''), 3000);
  };import React, { useState, useEffect, useRef } from 'react';

const GENDERS = ['', 'Male', 'Female', 'Other'];

const UserProfile = () => {
  // Mock auth context - replace with your actual auth
  const currentUser = { uid: 'demo-user', email: 'user@example.com' };
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    phone: '',
    birth: '',
    gender: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const fileInputRef = useRef();

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem 1rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    innerContainer: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    profileSection: {
      marginBottom: '3rem'
    },
    profileCardOuter: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      marginBottom: '2rem'
    },
    profileCard: {
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.85) 100%)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '2rem',
      boxShadow: '0 25px 50px rgba(102, 126, 234, 0.15), 0 0 0 1px rgba(102, 126, 234, 0.1)',
      border: '2px solid',
      borderImage: 'linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3)) 1',
      width: '100%',
      maxWidth: '600px',
      position: 'relative',
      transform: 'translateY(0)',
      transition: 'all 0.3s ease'
    },
    profilePicWrap: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '2rem'
    },
    profilePic: {
      width: '140px',
      height: '140px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '6px solid rgba(255, 255, 255, 0.8)',
      boxShadow: '0 16px 40px rgba(0, 0, 0, 0.15)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    editBtn: {
      position: 'absolute',
      bottom: '10px',
      right: 'calc(50% - 80px)',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      width: '44px',
      height: '44px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
      transition: 'all 0.3s ease',
      zIndex: 2
    },
    title: {
      color: '#2d3748',
      marginBottom: '2rem',
      fontSize: '2.2rem',
      textAlign: 'center',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    successMsg: {
      background: 'linear-gradient(135deg, #48bb78, #38a169)',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      marginBottom: '1.5rem',
      border: 'none',
      boxShadow: '0 4px 12px rgba(72, 187, 120, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    errorMsg: {
      background: 'linear-gradient(135deg, #f56565, #e53e3e)',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      marginBottom: '1.5rem',
      border: 'none',
      boxShadow: '0 4px 12px rgba(245, 101, 101, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    fieldsContainer: {
      marginBottom: '2.5rem'
    },
    fieldRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1.5rem',
      marginBottom: '1.5rem'
    },
    field: {
      display: 'flex',
      flexDirection: 'column'
    },
    fieldFull: {
      display: 'flex',
      flexDirection: 'column',
      marginBottom: '1.5rem'
    },
    label: {
      color: '#4a5568',
      fontWeight: '600',
      marginBottom: '0.75rem',
      fontSize: '0.95rem',
      letterSpacing: '0.025em'
    },
    input: {
      padding: '0.85rem 1rem',
      border: '2px solid rgba(102, 126, 234, 0.15)',
      borderRadius: '10px',
      fontSize: '0.95rem',
      transition: 'all 0.3s ease',
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%)',
      backdropFilter: 'blur(10px)',
      outline: 'none',
      fontFamily: 'inherit'
    },
    inputFocused: {
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.15), 0 4px 12px rgba(102, 126, 234, 0.1)',
      background: 'rgba(255, 255, 255, 0.95)'
    },
    inputDisabled: {
      background: 'rgba(0, 0, 0, 0.05)',
      color: '#a0aec0',
      cursor: 'not-allowed'
    },
    buttonRow: {
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginBottom: '1.5rem'
    },
    button: {
      padding: '1rem 2rem',
      border: 'none',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      letterSpacing: '0.025em',
      fontFamily: 'inherit'
    },
    passwordBtn: {
      background: 'linear-gradient(135deg, #718096, #4a5568)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(113, 128, 150, 0.3)'
    },
    saveBtn: {
      background: 'linear-gradient(135deg, #48bb78, #38a169)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(72, 187, 120, 0.3)'
    },
    testBtn: {
      background: 'linear-gradient(135deg, #4299e1, #3182ce)',
      color: 'white',
      boxShadow: '0 4px 12px rgba(66, 153, 225, 0.3)'
    },
    disabledBtn: {
      background: '#a0aec0',
      cursor: 'not-allowed',
      transform: 'none'
    },
    lastUpdated: {
      textAlign: 'center',
      color: '#718096',
      fontSize: '0.9rem',
      marginTop: '1rem',
      fontStyle: 'italic'
    },
    actionsSection: {
      marginTop: '3rem'
    },
    actionCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem',
      marginTop: '1.5rem'
    },
    actionCard: {
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.85) 100%)',
      backdropFilter: 'blur(20px)',
      borderRadius: '16px',
      padding: '2rem',
      boxShadow: '0 15px 35px rgba(102, 126, 234, 0.12)',
      border: '1px solid rgba(102, 126, 234, 0.2)',
      transition: 'all 0.4s ease',
      cursor: 'pointer'
    },
    actionCardTitle: {
      color: '#2d3748',
      marginBottom: '2rem',
      fontSize: '1.4rem',
      fontWeight: '600',
      textAlign: 'center'
    },
    actionButtons: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    },
    actionBtn: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '1.25rem 2rem',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
      fontFamily: 'inherit'
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    },
    modal: {
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
      backdropFilter: 'blur(20px)',
      borderRadius: '18px',
      padding: '2rem',
      width: '100%',
      maxWidth: '480px',
      boxShadow: '0 25px 50px rgba(102, 126, 234, 0.2)',
      border: '1px solid rgba(102, 126, 234, 0.2)',
      maxHeight: '90vh',
      overflowY: 'auto'
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      paddingBottom: '1rem',
      borderBottom: '2px solid rgba(0, 0, 0, 0.06)'
    },
    modalTitle: {
      color: '#2d3748',
      margin: 0,
      fontSize: '1.6rem',
      fontWeight: '700'
    },
    modalClose: {
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: '#718096',
      padding: '0.5rem',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      transition: 'all 0.2s ease'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    modalActions: {
      display: 'flex',
      gap: '1rem',
      marginTop: '2rem'
    },
    cancelBtn: {
      flex: 1,
      background: 'linear-gradient(135deg, #718096, #4a5568)',
      color: 'white',
      border: 'none',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      fontFamily: 'inherit'
    },
    submitBtn: {
      flex: 1,
      background: 'linear-gradient(135deg, #48bb78, #38a169)',
      color: 'white',
      border: 'none',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      fontFamily: 'inherit'
    }
  };

  const [focusedField, setFocusedField] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handlePicChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    
    // Simulate save
    setTimeout(() => {
      setSaving(false);
      setSuccess('Profile updated successfully! ✨');
      setLastUpdated(new Date().toLocaleString());
      setTimeout(() => setSuccess(''), 4000);
    }, 1500);
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.innerContainer}>
          <div style={styles.profileCardOuter}>
            <div style={styles.profileCard}>
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{ 
                  fontSize: '3rem', 
                  marginBottom: '1rem',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'pulse 2s infinite'
                }}>
                  ⟳
                </div>
                <p style={{ color: '#4a5568', fontSize: '1.1rem' }}>Loading your amazing profile...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.innerContainer}>
        <div style={styles.profileSection}>
          <div style={styles.profileCardOuter}>
            <form style={styles.profileCard} onSubmit={handleSave}>
              <div style={styles.profilePicWrap}>
                <img
                  src={preview || '/api/placeholder/140/140'}
                  alt="Profile"
                  style={{
                    ...styles.profilePic,
                    transform: focusedField ? 'scale(1.05)' : 'scale(1)'
                  }}
                  onClick={handleEditPic}
                />
                <button 
                  type="button" 
                  style={{
                    ...styles.editBtn,
                    transform: focusedField ? 'scale(1.1)' : 'scale(1)'
                  }}
                  onClick={handleEditPic}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.15)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  ✏️
                </button>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handlePicChange}
                />
              </div>

              <h2 style={styles.title}>✨ Edit Your Profile</h2>

              {success && (
                <div style={styles.successMsg}>
                  <span>✅</span>
                  <span>{success}</span>
                </div>
              )}

              {error && (
                <div style={styles.errorMsg}>
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <div style={styles.fieldsContainer}>
                <div style={styles.fieldRow}>
                  <div style={styles.field}>
                    <label style={styles.label}>First Name</label>
                    <input 
                      name="firstName" 
                      value={form.firstName} 
                      onChange={handleChange}
                      style={{
                        ...styles.input,
                        ...(focusedField === 'firstName' ? styles.inputFocused : {})
                      }}
                      onFocus={() => setFocusedField('firstName')}
                      onBlur={() => setFocusedField('')}
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Last Name</label>
                    <input 
                      name="lastName" 
                      value={form.lastName} 
                      onChange={handleChange}
                      style={{
                        ...styles.input,
                        ...(focusedField === 'lastName' ? styles.inputFocused : {})
                      }}
                      onFocus={() => setFocusedField('lastName')}
                      onBlur={() => setFocusedField('')}
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div style={styles.fieldFull}>
                  <label style={styles.label}>Username</label>
                  <input 
                    name="username" 
                    value={form.username} 
                    onChange={handleChange}
                    style={{
                      ...styles.input,
                      ...(focusedField === 'username' ? styles.inputFocused : {})
                    }}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField('')}
                    placeholder="@username"
                  />
                </div>

                <div style={styles.fieldFull}>
                  <label style={styles.label}>Email Address</label>
                  <input 
                    name="email" 
                    value={form.email} 
                    onChange={handleChange}
                    type="email"
                    disabled
                    style={{
                      ...styles.input,
                      ...styles.inputDisabled
                    }}
                  />
                </div>

                <div style={styles.fieldFull}>
                  <label style={styles.label}>Phone Number</label>
                  <input 
                    name="phone" 
                    value={form.phone} 
                    onChange={handleChange}
                    style={{
                      ...styles.input,
                      ...(focusedField === 'phone' ? styles.inputFocused : {})
                    }}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div style={styles.fieldRow}>
                  <div style={styles.field}>
                    <label style={styles.label}>Date of Birth</label>
                    <input 
                      name="birth" 
                      value={form.birth} 
                      onChange={handleChange}
                      type="date"
                      style={{
                        ...styles.input,
                        ...(focusedField === 'birth' ? styles.inputFocused : {})
                      }}
                      onFocus={() => setFocusedField('birth')}
                      onBlur={() => setFocusedField('')}
                    />
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Gender</label>
                    <select 
                      name="gender" 
                      value={form.gender} 
                      onChange={handleChange}
                      style={{
                        ...styles.input,
                        ...(focusedField === 'gender' ? styles.inputFocused : {})
                      }}
                      onFocus={() => setFocusedField('gender')}
                      onBlur={() => setFocusedField('')}
                    >
                      {GENDERS.map(g => <option key={g} value={g}>{g || 'Select Gender'}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div style={styles.buttonRow}>
                <button 
                  type="button" 
                  style={styles.passwordBtn}
                  onClick={() => setShowPasswordModal(true)}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  🔐 Change Password
                </button>
                
                <button 
                  type="submit"
                  disabled={saving}
                  style={{
                    ...styles.button,
                    ...(saving ? styles.disabledBtn : styles.saveBtn)
                  }}
                  onMouseEnter={(e) => !saving && (e.target.style.transform = 'translateY(-3px)')}
                  onMouseLeave={(e) => !saving && (e.target.style.transform = 'translateY(0)')}
                >
                  {saving ? (
                    <>
                      <span style={{ animation: 'spin 1s linear infinite' }}>⟳</span>
                      Saving...
                    </>
                  ) : (
                    <>💾 Save Profile</>
                  )}
                </button>
              </div>

              {lastUpdated && (
                <div style={styles.lastUpdated}>
                  📅 Last updated: {lastUpdated}
                </div>
              )}
            </form>
          </div>
        </div>

        <div style={styles.actionsSection}>
          <div style={styles.actionCards}>
            <div 
              style={styles.actionCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 20px 45px rgba(102, 126, 234, 0.18)';
                e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.2)';
              }}
            >
              <h3 style={styles.actionCardTitle}>✈️ Travel Actions</h3>
              <div style={styles.actionButtons}>
                <button 
                  style={styles.actionBtn}
                  onClick={() => alert('Redirecting to flights...')}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  ✈️ Search Flights
                </button>
                <button 
                  style={styles.actionBtn}
                  onClick={() => alert('Redirecting to bookings...')}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  🎫 View Bookings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPasswordModal && (
        <div style={styles.modalOverlay} onClick={() => setShowPasswordModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>🔐 Change Password</h3>
              <button 
                style={styles.modalClose}
                onClick={() => setShowPasswordModal(false)}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(0,0,0,0.1)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                ✕
              </button>
            </div>
            
            {passwordError && (
              <div style={styles.errorMsg}>
                <span>⚠️</span>
                <span>{passwordError}</span>
              </div>
            )}
            
            <form onSubmit={handlePasswordSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  style={{
                    ...styles.input,
                    ...(focusedField === 'currentPassword' ? styles.inputFocused : {})
                  }}
                  onFocus={() => setFocusedField('currentPassword')}
                  onBlur={() => setFocusedField('')}
                  placeholder="Enter your current password"
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  style={{
                    ...styles.input,
                    ...(focusedField === 'newPassword' ? styles.inputFocused : {})
                  }}
                  onFocus={() => setFocusedField('newPassword')}
                  onBlur={() => setFocusedField('')}
                  placeholder="Enter your new password"
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  style={{
                    ...styles.input,
                    ...(focusedField === 'confirmPassword' ? styles.inputFocused : {})
                  }}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField('')}
                  placeholder="Confirm your new password"
                  required
                />
              </div>
              
              <div style={styles.modalActions}>
                <button 
                  type="button" 
                  style={styles.cancelBtn}
                  onClick={() => setShowPasswordModal(false)}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={styles.submitBtn}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  🔐 Change Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @media (max-width: 768px) {
          .profile-field-row {
            grid-template-columns: 1fr !important;
          }
          
          .action-cards {
            grid-template-columns: 1fr !important;
          }
          
          .profile-btn-row {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          
          .modal-actions {
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  );
};

export default UserProfile;