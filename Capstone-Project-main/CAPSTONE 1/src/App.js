import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Search from './pages/Search';
import SeatsSelection from './pages/SeatsSelection';
import Dashboard from './pages/Dashboard';

// Initialize mock data in Local Storage
const initializeMockData = () => {
  // Initialize users if not exists
  if (!localStorage.getItem('users')) {
    const defaultUsers = [
      { username: 'admin', password: 'admin123' },
      { username: 'user1', password: 'password1' },
      { username: 'user2', password: 'password2' },
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
  }

  // Initialize trips if not exists
  if (!localStorage.getItem('trips')) {
    const defaultTrips = [
      {
        id: 'T001',
        origin: 'New York',
        destination: 'Boston',
        date: '2024-12-25',
        time: '08:00 AM',
        price: 50,
        totalSeats: 20,
      },
      {
        id: 'T002',
        origin: 'New York',
        destination: 'Philadelphia',
        date: '2024-12-25',
        time: '10:00 AM',
        price: 40,
        totalSeats: 20,
      },
      {
        id: 'T003',
        origin: 'Boston',
        destination: 'New York',
        date: '2024-12-26',
        time: '02:00 PM',
        price: 50,
        totalSeats: 20,
      },
      {
        id: 'T004',
        origin: 'Philadelphia',
        destination: 'New York',
        date: '2024-12-26',
        time: '04:00 PM',
        price: 40,
        totalSeats: 20,
      },
      {
        id: 'T005',
        origin: 'New York',
        destination: 'Washington DC',
        date: '2024-12-27',
        time: '09:00 AM',
        price: 60,
        totalSeats: 20,
      },
      {
        id: 'T006',
        origin: 'Washington DC',
        destination: 'New York',
        date: '2024-12-27',
        time: '03:00 PM',
        price: 60,
        totalSeats: 20,
      },
    ];
    localStorage.setItem('trips', JSON.stringify(defaultTrips));
  }

  // Initialize bookings if not exists
  if (!localStorage.getItem('bookings')) {
    localStorage.setItem('bookings', JSON.stringify([]));
  }
};

function AppRoutes() {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <Search />
          </ProtectedRoute>
        }
      />
      <Route
        path="/seats/:tripId"
        element={
          <ProtectedRoute>
            <SeatsSelection />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  useEffect(() => {
    // Initialize mock data on app load
    initializeMockData();
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

