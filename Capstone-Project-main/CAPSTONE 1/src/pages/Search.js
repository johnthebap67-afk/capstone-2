import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';

const Search = () => {
  const [trips] = useLocalStorage('trips', []);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [filteredTrips, setFilteredTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Filter trips based on search criteria
    if (origin || destination || date) {
      const filtered = trips.filter((trip) => {
        const matchOrigin = !origin || trip.origin.toLowerCase().includes(origin.toLowerCase());
        const matchDestination = !destination || trip.destination.toLowerCase().includes(destination.toLowerCase());
        const matchDate = !date || trip.date === date;
        return matchOrigin && matchDestination && matchDate;
      });
      setFilteredTrips(filtered);
    } else {
      setFilteredTrips([]);
    }
  }, [origin, destination, date, trips]);

  const handleSelectSeats = (tripId) => {
    navigate(`/seats/${tripId}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Search Bus Trips</h1>
        <a href="/dashboard" style={styles.link}>View Dashboard</a>
      </div>

      <div style={styles.searchCard}>
        <h2 style={styles.subtitle}>Search Filters</h2>
        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Origin:</label>
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              style={styles.input}
              placeholder="Enter origin city"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Destination:</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              style={styles.input}
              placeholder="Enter destination city"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Date:</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={styles.input}
            />
          </div>
        </div>
      </div>

      <div style={styles.resultsContainer}>
        <h2 style={styles.subtitle}>Available Trips</h2>
        {filteredTrips.length === 0 ? (
          <div style={styles.noResults}>
            {origin || destination || date
              ? 'No trips found matching your criteria'
              : 'Enter search criteria to find trips'}
          </div>
        ) : (
          <div style={styles.tripsList}>
            {filteredTrips.map((trip) => (
              <div key={trip.id} style={styles.tripCard}>
                <div style={styles.tripInfo}>
                  <div style={styles.route}>
                    <span style={styles.city}>{trip.origin}</span>
                    <span style={styles.arrow}>→</span>
                    <span style={styles.city}>{trip.destination}</span>
                  </div>
                  <div style={styles.details}>
                    <span>Date: {trip.date}</span>
                    <span>Time: {trip.time}</span>
                    <span>Price: ${trip.price}</span>
                    <span>Available Seats: {trip.totalSeats}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleSelectSeats(trip.id)}
                  style={styles.selectButton}
                >
                  Select Seats
                </button>
              </div>
            ))}
          </div>
        )}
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
  link: {
    color: '#007bff',
    textDecoration: 'none',
    fontSize: '16px',
  },
  searchCard: {
    maxWidth: '1200px',
    margin: '0 auto 30px',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  subtitle: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#333',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    color: '#555',
    fontSize: '14px',
    fontWeight: '500',
  },
  input: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px',
  },
  resultsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  noResults: {
    textAlign: 'center',
    color: '#999',
    padding: '40px',
    fontSize: '16px',
  },
  tripsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  tripCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#fafafa',
  },
  tripInfo: {
    flex: 1,
  },
  route: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#333',
  },
  city: {
    margin: '0 10px',
  },
  arrow: {
    color: '#007bff',
    margin: '0 10px',
  },
  details: {
    display: 'flex',
    gap: '20px',
    fontSize: '14px',
    color: '#666',
    flexWrap: 'wrap',
  },
  selectButton: {
    padding: '12px 24px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: '500',
  },
};

export default Search;

