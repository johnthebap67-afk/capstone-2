# Bus Booking React Application

A complete, functional React application for bus booking with Local Storage persistence.

## Features

- **User Authentication**: Login system with Local Storage-based user management
- **Trip Search**: Search for bus trips by origin, destination, and date
- **Seat Selection**: Interactive seat map for selecting available seats
- **Booking Management**: View all bookings in the dashboard
- **Protected Routes**: Authentication-protected routes for search, seats, and dashboard

## Tech Stack

- React 18.2.0
- React Router DOM 6.20.0
- Local Storage for data persistence
- Custom hooks for Local Storage management
- Context API for authentication

## Installation

1. Navigate to the project directory:
```bash
cd "CAPSTONE 1"
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Default Login Credentials

The app comes with pre-configured users:
- Username: `admin`, Password: `admin123`
- Username: `user1`, Password: `password1`
- Username: `user2`, Password: `password2`

## Project Structure

```
src/
├── App.js                 # Main app component with routes and mock data initialization
├── index.js               # Entry point
├── index.css              # Global styles
├── components/
│   └── ProtectedRoute.js  # Route protection component
├── context/
│   └── AuthContext.js     # Authentication context provider
├── hooks/
│   └── useLocalStorage.js # Custom hook for Local Storage management
└── pages/
    ├── Login.js           # Login page
    ├── Search.js          # Trip search page
    ├── SeatsSelection.js  # Seat selection page
    └── Dashboard.js       # User dashboard with bookings
```

## Data Structures

### Users (Local Storage: 'users')
```javascript
[{ username: string, password: string }]
```

### Trips (Local Storage: 'trips')
```javascript
[{ 
  id: string, 
  origin: string, 
  destination: string, 
  date: string, 
  time: string, 
  price: number, 
  totalSeats: number 
}]
```

### Bookings (Local Storage: 'bookings')
```javascript
[{ 
  bookingId: string, 
  username: string, 
  tripId: string, 
  date: string, 
  seats: string[], 
  totalPrice: number 
}]
```

## Routes

- `/login` - Login page (redirects to dashboard if already logged in)
- `/search` - Trip search page (protected)
- `/seats/:tripId` - Seat selection page (protected)
- `/dashboard` - User dashboard (protected)
- `/` - Redirects to `/login`

## Features Implementation

- ✅ Custom `useLocalStorage` hook for Local Storage management
- ✅ `AuthContext` for global authentication state
- ✅ Protected routes using `ProtectedRoute` component
- ✅ Mock data initialization on app load
- ✅ Seat map with availability checking
- ✅ Dynamic price calculation
- ✅ Booking creation and storage
- ✅ User-specific booking filtering

## Notes

- All data persists in browser Local Storage
- Mock data is automatically initialized on first app load
- Seat availability is checked against existing bookings
- Bookings are filtered by current user in the dashboard

