import React, { useState, useEffect } from 'react';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from '../../firebase';
import './FlightManagement.css';

const FlightManagement = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [formData, setFormData] = useState({
    flightNumber: '',
    origin: '',
    destination: '',
    departureDate: '',
    departureTime: '',
    arrivalTime: '',
    duration: '',
    price: '',
    airline: 'SkyLink Airlines',
    seatsAvailable: '',
    cabinClass: 'economy',
    aircraft: '',
    terminal: ''
  });

  useEffect(() => {
    loadFlights();
  }, []);

  const loadFlights = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'flights'), orderBy('departureDate'));
      const snapshot = await getDocs(q);
      const flightsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFlights(flightsData);
    } catch (error) {
      console.error('Error loading flights:', error);
      alert('Error loading flights');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      flightNumber: '',
      origin: '',
      destination: '',
      departureDate: '',
      departureTime: '',
      arrivalTime: '',
      duration: '',
      price: '',
      airline: 'SkyLink Airlines',
      seatsAvailable: '',
      cabinClass: 'economy',
      aircraft: '',
      terminal: ''
    });
  };

  const handleAddFlight = async (e) => {
    e.preventDefault();
    
    try {
      const flightData = {
        ...formData,
        price: parseFloat(formData.price),
        seatsAvailable: parseInt(formData.seatsAvailable),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await addDoc(collection(db, 'flights'), flightData);
      alert('Flight added successfully!');
      setShowAddModal(false);
      resetForm();
      loadFlights();
    } catch (error) {
      console.error('Error adding flight:', error);
      alert('Error adding flight');
    }
  };

  const handleEditFlight = async (e) => {
    e.preventDefault();
    
    try {
      const flightData = {
        ...formData,
        price: parseFloat(formData.price),
        seatsAvailable: parseInt(formData.seatsAvailable),
        updatedAt: new Date()
      };

      await updateDoc(doc(db, 'flights', selectedFlight.id), flightData);
      alert('Flight updated successfully!');
      setShowEditModal(false);
      setSelectedFlight(null);
      resetForm();
      loadFlights();
    } catch (error) {
      console.error('Error updating flight:', error);
      alert('Error updating flight');
    }
  };

  const handleDeleteFlight = async (flightId) => {
    if (window.confirm('Are you sure you want to delete this flight?')) {
      try {
        await deleteDoc(doc(db, 'flights', flightId));
        alert('Flight deleted successfully!');
        loadFlights();
      } catch (error) {
        console.error('Error deleting flight:', error);
        alert('Error deleting flight');
      }
    }
  };

  const openEditModal = (flight) => {
    setSelectedFlight(flight);
    setFormData({
      flightNumber: flight.flightNumber,
      origin: flight.origin,
      destination: flight.destination,
      departureDate: flight.departureDate,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      duration: flight.duration,
      price: flight.price.toString(),
      airline: flight.airline,
      seatsAvailable: flight.seatsAvailable.toString(),
      cabinClass: flight.cabinClass,
      aircraft: flight.aircraft || '',
      terminal: flight.terminal || ''
    });
    setShowEditModal(true);
  };

  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  if (loading) {
    return (
      <div className="flight-loading">
        <div className="loading-spinner"></div>
        <p>Loading flights...</p>
      </div>
    );
  }

  return (
    <div className="flight-management">
      <div className="flight-header">
        <h2>Flight Management</h2>
        <button className="add-flight-btn" onClick={openAddModal}>
          + Add New Flight
        </button>
      </div>

      <div className="flights-table">
        <table>
          <thead>
            <tr>
              <th>Flight Number</th>
              <th>Route</th>
              <th>Date</th>
              <th>Time</th>
              <th>Price</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {flights.map(flight => (
              <tr key={flight.id}>
                <td>{flight.flightNumber}</td>
                <td>{flight.origin} → {flight.destination}</td>
                <td>{new Date(flight.departureDate).toLocaleDateString()}</td>
                <td>{flight.departureTime} - {flight.arrivalTime}</td>
                <td>${flight.price}</td>
                <td>{flight.seatsAvailable}</td>
                <td>
                  <span className={`status ${flight.seatsAvailable > 0 ? 'active' : 'full'}`}>
                    {flight.seatsAvailable > 0 ? 'Available' : 'Full'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="edit-btn"
                      onClick={() => openEditModal(flight)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDeleteFlight(flight.id)}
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

      {/* Add Flight Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Add New Flight</h3>
              <button onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddFlight}>
              <div className="form-row">
                <div className="form-group">
                  <label>Flight Number</label>
                  <input
                    type="text"
                    name="flightNumber"
                    value={formData.flightNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Airline</label>
                  <input
                    type="text"
                    name="airline"
                    value={formData.airline}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Origin</label>
                  <input
                    type="text"
                    name="origin"
                    value={formData.origin}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Departure Date</label>
                  <input
                    type="date"
                    name="departureDate"
                    value={formData.departureDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Departure Time</label>
                  <input
                    type="time"
                    name="departureTime"
                    value={formData.departureTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Arrival Time</label>
                  <input
                    type="time"
                    name="arrivalTime"
                    value={formData.arrivalTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., 2h 30m"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Seats Available</label>
                  <input
                    type="number"
                    name="seatsAvailable"
                    value={formData.seatsAvailable}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Cabin Class</label>
                  <select
                    name="cabinClass"
                    value={formData.cabinClass}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="economy">Economy</option>
                    <option value="premium-economy">Premium Economy</option>
                    <option value="business">Business</option>
                    <option value="first">First Class</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Aircraft</label>
                  <input
                    type="text"
                    name="aircraft"
                    value={formData.aircraft}
                    onChange={handleInputChange}
                    placeholder="e.g., Boeing 787"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Terminal</label>
                  <input
                    type="text"
                    name="terminal"
                    value={formData.terminal}
                    onChange={handleInputChange}
                    placeholder="e.g., Terminal 1"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit">Add Flight</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Flight Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Edit Flight</h3>
              <button onClick={() => setShowEditModal(false)}>×</button>
            </div>
            <form onSubmit={handleEditFlight}>
              <div className="form-row">
                <div className="form-group">
                  <label>Flight Number</label>
                  <input
                    type="text"
                    name="flightNumber"
                    value={formData.flightNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Airline</label>
                  <input
                    type="text"
                    name="airline"
                    value={formData.airline}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Origin</label>
                  <input
                    type="text"
                    name="origin"
                    value={formData.origin}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Destination</label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Departure Date</label>
                  <input
                    type="date"
                    name="departureDate"
                    value={formData.departureDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Departure Time</label>
                  <input
                    type="time"
                    name="departureTime"
                    value={formData.departureTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Arrival Time</label>
                  <input
                    type="time"
                    name="arrivalTime"
                    value={formData.arrivalTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., 2h 30m"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Seats Available</label>
                  <input
                    type="number"
                    name="seatsAvailable"
                    value={formData.seatsAvailable}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Cabin Class</label>
                  <select
                    name="cabinClass"
                    value={formData.cabinClass}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="economy">Economy</option>
                    <option value="premium-economy">Premium Economy</option>
                    <option value="business">Business</option>
                    <option value="first">First Class</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Aircraft</label>
                  <input
                    type="text"
                    name="aircraft"
                    value={formData.aircraft}
                    onChange={handleInputChange}
                    placeholder="e.g., Boeing 787"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Terminal</label>
                  <input
                    type="text"
                    name="terminal"
                    value={formData.terminal}
                    onChange={handleInputChange}
                    placeholder="e.g., Terminal 1"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button type="submit">Update Flight</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightManagement; 