// Utility script to add sample flights to Firestore
// Run this in the browser console to populate flights collection

import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const sampleFlights = [
  {
    flightNumber: 'SK101',
    origin: 'New York',
    destination: 'London',
    departureDate: '2024-01-15',
    departureTime: '10:00 AM',
    arrivalTime: '10:00 PM',
    duration: '7h 0m',
    price: 450,
    airline: 'SkyLink Airlines',
    seatsAvailable: 45,
    cabinClass: 'economy',
    aircraft: 'Boeing 787',
    terminal: 'Terminal 1'
  },
  {
    flightNumber: 'SK102',
    origin: 'New York',
    destination: 'London',
    departureDate: '2024-01-15',
    departureTime: '2:00 PM',
    arrivalTime: '2:00 AM',
    duration: '7h 0m',
    price: 520,
    airline: 'SkyLink Airlines',
    seatsAvailable: 32,
    cabinClass: 'economy',
    aircraft: 'Airbus A350',
    terminal: 'Terminal 2'
  },
  {
    flightNumber: 'SK103',
    origin: 'New York',
    destination: 'London',
    departureDate: '2024-01-15',
    departureTime: '8:00 PM',
    arrivalTime: '8:00 AM',
    duration: '7h 0m',
    price: 380,
    airline: 'SkyLink Airlines',
    seatsAvailable: 28,
    cabinClass: 'economy',
    aircraft: 'Boeing 777',
    terminal: 'Terminal 1'
  },
  {
    flightNumber: 'SK201',
    origin: 'London',
    destination: 'Paris',
    departureDate: '2024-01-16',
    departureTime: '9:00 AM',
    arrivalTime: '12:00 PM',
    duration: '1h 0m',
    price: 120,
    airline: 'SkyLink Airlines',
    seatsAvailable: 60,
    cabinClass: 'economy',
    aircraft: 'Airbus A320',
    terminal: 'Terminal 3'
  },
  {
    flightNumber: 'SK202',
    origin: 'London',
    destination: 'Paris',
    departureDate: '2024-01-16',
    departureTime: '3:00 PM',
    arrivalTime: '6:00 PM',
    duration: '1h 0m',
    price: 150,
    airline: 'SkyLink Airlines',
    seatsAvailable: 45,
    cabinClass: 'economy',
    aircraft: 'Airbus A320',
    terminal: 'Terminal 3'
  },
  {
    flightNumber: 'SK301',
    origin: 'Paris',
    destination: 'Tokyo',
    departureDate: '2024-01-17',
    departureTime: '11:00 AM',
    arrivalTime: '6:00 AM',
    duration: '12h 0m',
    price: 850,
    airline: 'SkyLink Airlines',
    seatsAvailable: 25,
    cabinClass: 'economy',
    aircraft: 'Boeing 787',
    terminal: 'Terminal 2'
  },
  {
    flightNumber: 'SK401',
    origin: 'Tokyo',
    destination: 'Sydney',
    departureDate: '2024-01-18',
    departureTime: '10:00 PM',
    arrivalTime: '8:00 AM',
    duration: '9h 0m',
    price: 720,
    airline: 'SkyLink Airlines',
    seatsAvailable: 30,
    cabinClass: 'economy',
    aircraft: 'Airbus A350',
    terminal: 'Terminal 1'
  },
  {
    flightNumber: 'SK501',
    origin: 'Sydney',
    destination: 'Los Angeles',
    departureDate: '2024-01-19',
    departureTime: '2:00 PM',
    arrivalTime: '10:00 AM',
    duration: '13h 0m',
    price: 680,
    airline: 'SkyLink Airlines',
    seatsAvailable: 35,
    cabinClass: 'economy',
    aircraft: 'Boeing 777',
    terminal: 'Terminal 2'
  }
];

export const addSampleFlights = async () => {
  try {
    console.log('Adding sample flights to Firestore...');
    
    for (const flight of sampleFlights) {
      await addDoc(collection(db, "flights"), {
        ...flight,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    
    console.log('Sample flights added successfully!');
    return true;
  } catch (error) {
    console.error('Error adding sample flights:', error);
    return false;
  }
};

// Function to run in browser console
export const runSampleFlightImport = () => {
  addSampleFlights().then(success => {
    if (success) {
      alert('Sample flights added successfully!');
    } else {
      alert('Failed to add sample flights. Check console for details.');
    }
  });
}; 