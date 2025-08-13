import React, { useState, useEffect } from 'react';
import { 
  collection, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from '../../firebase';
import './UserManagement.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      console.log('🔍 Loading users for admin...');
      setLoading(true);
      setError(null);
      
      // Try to get users with error handling
      let usersData = [];
      try {
        console.log('📊 Attempting to query users collection...');
        const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
        console.log('📋 Query created, fetching documents...');
        const snapshot = await getDocs(q);
        console.log('📈 Snapshot received, processing documents...');
        usersData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        console.log('✅ Loaded', usersData.length, 'users successfully');
      } catch (error) {
        console.error('❌ Error loading users:', error);
        console.error('❌ Error code:', error.code);
        console.error('❌ Error message:', error.message);
        setError(`Failed to load users: ${error.message} (Code: ${error.code})`);
        return;
      }
      
      setUsers(usersData);
    } catch (error) {
      console.error('❌ Unexpected error:', error);
      setError('Unexpected error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      console.log('🔄 Updating user role:', userId, 'to', newRole);
      await updateDoc(doc(db, 'users', userId), {
        role: newRole,
        updatedAt: new Date()
      });
      console.log('✅ User role updated successfully');
      alert('User role updated successfully!');
      loadUsers();
    } catch (error) {
      console.error('❌ Error updating user role:', error);
      alert('Error updating user role: ' + error.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        console.log('🗑️ Deleting user:', userId);
        await deleteDoc(doc(db, 'users', userId));
        console.log('✅ User deleted successfully');
        alert('User deleted successfully!');
        loadUsers();
      } catch (error) {
        console.error('❌ Error deleting user:', error);
        alert('Error deleting user: ' + error.message);
      }
    }
  };

  const showUserDetails = (user) => {
    setSelectedUser(user);
    setShowDetailsModal(true);
  };

  const filteredUsers = users.filter(user => {
    return (
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'danger';
      case 'user':
        return 'primary';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (error) {
      return 'Invalid Date';
    }
  };

  if (loading) {
    return (
      <div className="user-loading">
        <div className="loading-spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-error">
        <h3>Error Loading Users</h3>
        <p>{error}</p>
        <button onClick={loadUsers} style={{
          background: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="user-management">
      <div className="user-header">
        <h2>User Management</h2>
        <div className="user-stats">
          <span>Total: {users.length}</span>
          <span>Admins: {users.filter(u => u.role === 'admin').length}</span>
          <span>Users: {users.filter(u => u.role === 'user').length}</span>
        </div>
      </div>

      <div className="user-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {users.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <h3>No Users Found</h3>
          <p>There are no users in the system yet.</p>
        </div>
      ) : (
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.id.slice(-8)}</td>
                  <td>
                    {user.firstName && user.lastName 
                      ? `${user.firstName} ${user.lastName}`
                      : 'N/A'
                    }
                  </td>
                  <td>{user.email || 'N/A'}</td>
                  <td>
                    <span className={`role ${getRoleColor(user.role)}`}>
                      {user.role || 'user'}
                    </span>
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td>{formatDate(user.updatedAt)}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="view-btn"
                        onClick={() => showUserDetails(user)}
                      >
                        View
                      </button>
                      <select
                        className="role-select"
                        value={user.role || 'user'}
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* User Details Modal */}
      {showDetailsModal && selectedUser && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>User Details</h3>
              <button onClick={() => setShowDetailsModal(false)}>×</button>
            </div>
            <div className="user-details">
              <div className="detail-section">
                <h4>Basic Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <strong>User ID:</strong> {selectedUser.id}
                  </div>
                  <div className="detail-item">
                    <strong>Email:</strong> {selectedUser.email || 'N/A'}
                  </div>
                  <div className="detail-item">
                    <strong>First Name:</strong> {selectedUser.firstName || 'N/A'}
                  </div>
                  <div className="detail-item">
                    <strong>Last Name:</strong> {selectedUser.lastName || 'N/A'}
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Account Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <strong>Role:</strong> 
                    <span className={`role ${getRoleColor(selectedUser.role)}`}>
                      {selectedUser.role || 'user'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <strong>Created:</strong> {formatDate(selectedUser.createdAt)}
                  </div>
                  <div className="detail-item">
                    <strong>Last Updated:</strong> {formatDate(selectedUser.updatedAt)}
                  </div>
                </div>
              </div>

              {selectedUser.phone && (
                <div className="detail-section">
                  <h4>Contact Information</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Phone:</strong> {selectedUser.phone}
                    </div>
                    {selectedUser.birth && (
                      <div className="detail-item">
                        <strong>Date of Birth:</strong> {selectedUser.birth}
                      </div>
                    )}
                    {selectedUser.gender && (
                      <div className="detail-item">
                        <strong>Gender:</strong> {selectedUser.gender}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowDetailsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement; 