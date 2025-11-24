import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import { useAuth } from '../context/AuthContext';

const SeatsSelection = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const [trips] = useLocalStorage('trips', []);
  const [bookings, setBookings] = useLocalStorage('bookings', []);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    // Find the selected trip
    const trip = trips.find((t) => t.id === tripId);
    if (trip) {
      setSelectedTrip(trip);
    }
  }, [tripId, trips]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seat)) {
        return prev.filter((s) => s !== seat);
      } else {
        return [...prev, seat];
      }
    });
  };

  const isSeatBooked = (seat) => {
    if (!selectedTrip) return false;
    const tripBookings = bookings.filter((b) => b.tripId === tripId);
    const bookedSeats = tripBookings.flatMap((b) => b.seats);
    return bookedSeats.includes(seat);
  };

  const isSeatSelected = (seat) => {
    return selectedSeats.includes(seat);
  };

  const calculateTotalPrice = () => {
    if (!selectedTrip) return 0;
    return selectedSeats.length * selectedTrip.price;
  };

  const handleConfirmBooking = () => {
    if (!selectedTrip || selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    if (!currentUser) {
      alert('You must be logged in to make a booking');
      navigate('/login');
      return;
    }

    // Create new booking
    const newBooking = {
      bookingId: `BK${Date.now()}`,
      username: currentUser.username,
      tripId: selectedTrip.id,
      date: selectedTrip.date,
      seats: selectedSeats,
      totalPrice: calculateTotalPrice(),
    };

    // Add new booking using the hook's setValue function
    setBookings([...bookings, newBooking]);

    // Show success message
    alert('Booking confirmed successfully! You will be redirected to the dashboard.');
    
    // Redirect to HTML dashboard page
    // Works both with npm start (React server) and when opening HTML directly
    setTimeout(() => {
      const origin = window.location.origin;
      const protocol = window.location.protocol;
      
      // Check if we're running on a server (http/https) or file protocol
      if (protocol === 'http:' || protocol === 'https:') {
        // Running on server - use public folder dashboard
        const dashboardUrl = origin + '/dashboard.html';
        console.log('Redirecting to dashboard (server):', dashboardUrl);
        window.location.replace(dashboardUrl);
      } else {
        // File protocol - redirect to website folder dashboard
        // Calculate relative path to website folder
        const currentPath = window.location.pathname;
        const pathToWebsite = '../website/dashboard.html';
        console.log('Redirecting to dashboard (file):', pathToWebsite);
        window.location.href = pathToWebsite;
      }
    }, 300);
  };

  if (!selectedTrip) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading trip details...</div>
      </div>
    );
  }

  // Generate seat map
  const rows = ['A', 'B', 'C', 'D'];
  const cols = [1, 2, 3, 4, 5];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Select Seats</h1>
        <button onClick={() => navigate('/search')} style={styles.backButton}>
          Back to Search
        </button>
      </div>

      <div style={styles.tripInfo}>
        <h2 style={styles.subtitle}>
          {selectedTrip.origin} → {selectedTrip.destination}
        </h2>
        <div style={styles.details}>
          <span>Date: {selectedTrip.date}</span>
          <span>Time: {selectedTrip.time}</span>
          <span>Price per seat: ${selectedTrip.price}</span>
        </div>
      </div>

      <div style={styles.seatMapContainer}>
        <h3 style={styles.seatMapTitle}>Seat Map</h3>
        <div style={styles.legend}>
          <div style={styles.legendItem}>
            <div style={{ ...styles.seat, backgroundColor: '#4CAF50' }}></div>
            <span>Available</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{ ...styles.seat, backgroundColor: '#f44336' }}></div>
            <span>Booked</span>
          </div>
          <div style={styles.legendItem}>
            <div style={{ ...styles.seat, backgroundColor: '#2196F3' }}></div>
            <span>Selected</span>
          </div>
        </div>

        <div style={styles.seatMap}>
          {rows.map((row) => (
            <div key={row} style={styles.seatRow}>
              {cols.map((col) => {
                const seat = `${row}${col}`;
                const booked = isSeatBooked(seat);
                const selected = isSeatSelected(seat);
                let seatStyle = { ...styles.seat };

                if (booked) {
                  seatStyle.backgroundColor = '#f44336';
                  seatStyle.cursor = 'not-allowed';
                } else if (selected) {
                  seatStyle.backgroundColor = '#2196F3';
                  seatStyle.color = 'white';
                } else {
                  seatStyle.backgroundColor = '#4CAF50';
                }

                return (
                  <button
                    key={seat}
                    onClick={() => !booked && toggleSeat(seat)}
                    disabled={booked}
                    style={seatStyle}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div style={styles.summary}>
        <div style={styles.summaryInfo}>
          <div style={styles.summaryRow}>
            <span>Selected Seats:</span>
            <span style={styles.summaryValue}>
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
            </span>
          </div>
          <div style={styles.summaryRow}>
            <span>Total Price:</span>
            <span style={styles.summaryValue}>${calculateTotalPrice()}</span>
          </div>
        </div>
        <button
          onClick={handleConfirmBooking}
          disabled={selectedSeats.length === 0}
          style={{
            ...styles.confirmButton,
            opacity: selectedSeats.length === 0 ? 0.5 : 1,
            cursor: selectedSeats.length === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          Confirm Payment and Complete Booking
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  header: {
    maxWidth: '1200px',
    margin: '0 auto 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '28px',
    color: '#333',
    margin: 0,
  },
  backButton: {
    padding: '10px 20px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  tripInfo: {
    maxWidth: '1200px',
    margin: '0 auto 30px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  subtitle: {
    fontSize: '22px',
    marginBottom: '10px',
    color: '#333',
  },
  details: {
    display: 'flex',
    gap: '20px',
    fontSize: '14px',
    color: '#666',
    flexWrap: 'wrap',
  },
  seatMapContainer: {
    maxWidth: '1200px',
    margin: '0 auto 30px',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  seatMapTitle: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#333',
  },
  legend: {
    display: 'flex',
    gap: '30px',
    marginBottom: '30px',
    justifyContent: 'center',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
  },
  seatMap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center',
  },
  seatRow: {
    display: 'flex',
    gap: '10px',
  },
  seat: {
    width: '50px',
    height: '50px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#333',
  },
  summary: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  summaryRow: {
    display: 'flex',
    gap: '20px',
    fontSize: '16px',
  },
  summaryValue: {
    fontWeight: 'bold',
    color: '#007bff',
  },
  confirmButton: {
    padding: '15px 40px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666',
  },
};

export default SeatsSelection;

