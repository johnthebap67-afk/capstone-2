import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useLocalStorage from '../hooks/useLocalStorage';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [bookings] = useLocalStorage('bookings', []);
  const [trips] = useLocalStorage('trips', []);
  const [userBookings, setUserBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      // Filter bookings for current user
      const filtered = bookings.filter(
        (booking) => booking.username === currentUser.username
      );
      // Enrich bookings with trip details
      const enriched = filtered.map((booking) => {
        const trip = trips.find((t) => t.id === booking.tripId);
        return {
          ...booking,
          trip: trip || null,
        };
      });
      // Sort by date (newest first)
      enriched.sort((a, b) => new Date(b.date) - new Date(a.date));
      setUserBookings(enriched);
    }
  }, [bookings, trips, currentUser]);

  // Calculate summary statistics
  const summary = useMemo(() => {
    const totalBookings = userBookings.length;
    const totalSpent = userBookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0);
    const totalSeats = userBookings.reduce((sum, booking) => sum + (booking.seats?.length || 0), 0);
    return { totalBookings, totalSpent, totalSeats };
  }, [userBookings]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.welcomeText}>Welcome back, <strong>{currentUser?.username}</strong>!</p>
        </div>
        <div style={styles.headerActions}>
          <button onClick={() => navigate('/search')} style={styles.button}>
            Search Trips
          </button>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        </div>
      </div>

      {userBookings.length === 0 ? (
        <div style={styles.noBookings}>
          <div style={styles.noBookingsIcon}>📋</div>
          <h2 style={styles.noBookingsTitle}>No Bookings Yet</h2>
          <p style={styles.noBookingsText}>You haven't made any bookings. Start searching for trips to book your journey!</p>
          <button onClick={() => navigate('/search')} style={styles.searchButton}>
            Search for Trips
          </button>
        </div>
      ) : (
        <>
          {/* Summary Statistics */}
          <div style={styles.summaryContainer}>
            <div style={styles.summaryCard}>
              <div style={styles.summaryIcon}>📊</div>
              <div style={styles.summaryContent}>
                <div style={styles.summaryLabel}>Total Bookings</div>
                <div style={styles.summaryValue}>{summary.totalBookings}</div>
              </div>
            </div>
            <div style={styles.summaryCard}>
              <div style={styles.summaryIcon}>💺</div>
              <div style={styles.summaryContent}>
                <div style={styles.summaryLabel}>Total Seats</div>
                <div style={styles.summaryValue}>{summary.totalSeats}</div>
              </div>
            </div>
            <div style={styles.summaryCard}>
              <div style={styles.summaryIcon}>💰</div>
              <div style={styles.summaryContent}>
                <div style={styles.summaryLabel}>Total Spent</div>
                <div style={styles.summaryValue}>${summary.totalSpent.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Bookings List */}
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>My Bookings ({userBookings.length})</h2>
          </div>

          <div style={styles.bookingsContainer}>
            {userBookings.map((booking) => (
              <div key={booking.bookingId} style={styles.bookingCard}>
                <div style={styles.bookingCardHeader}>
                  <div style={styles.bookingRoute}>
                    <div style={styles.routeIcon}>🚌</div>
                    <div>
                      <h2 style={styles.bookingTitle}>
                        {booking.trip
                          ? `${booking.trip.origin} → ${booking.trip.destination}`
                          : 'Trip Details Not Available'}
                      </h2>
                      <div style={styles.bookingId}>Booking ID: {booking.bookingId}</div>
                    </div>
                  </div>
                  <div style={styles.bookingPrice}>
                    <div style={styles.priceLabel}>Total Amount</div>
                    <div style={styles.priceAmount}>${booking.totalPrice}</div>
                  </div>
                </div>

                <div style={styles.bookingDivider}></div>

                <div style={styles.bookingDetails}>
                  <div style={styles.detailSection}>
                    <div style={styles.detailItem}>
                      <span style={styles.detailIcon}>📅</span>
                      <div>
                        <div style={styles.detailLabel}>Travel Date</div>
                        <div style={styles.detailValue}>{booking.date}</div>
                      </div>
                    </div>
                    {booking.trip && (
                      <div style={styles.detailItem}>
                        <span style={styles.detailIcon}>🕐</span>
                        <div>
                          <div style={styles.detailLabel}>Departure Time</div>
                          <div style={styles.detailValue}>{booking.trip.time}</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={styles.detailSection}>
                    {booking.trip && (
                      <>
                        <div style={styles.detailItem}>
                          <span style={styles.detailIcon}>📍</span>
                          <div>
                            <div style={styles.detailLabel}>Origin</div>
                            <div style={styles.detailValue}>{booking.trip.origin}</div>
                          </div>
                        </div>
                        <div style={styles.detailItem}>
                          <span style={styles.detailIcon}>🎯</span>
                          <div>
                            <div style={styles.detailLabel}>Destination</div>
                            <div style={styles.detailValue}>{booking.trip.destination}</div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div style={styles.detailSection}>
                    <div style={styles.detailItem}>
                      <span style={styles.detailIcon}>💺</span>
                      <div>
                        <div style={styles.detailLabel}>Selected Seats</div>
                        <div style={styles.seatsValue}>
                          {booking.seats.map((seat, index) => (
                            <span key={index} style={styles.seatBadge}>
                              {seat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    {booking.trip && (
                      <div style={styles.detailItem}>
                        <span style={styles.detailIcon}>💵</span>
                        <div>
                          <div style={styles.detailLabel}>Price per Seat</div>
                          <div style={styles.detailValue}>${booking.trip.price}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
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
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '20px',
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '32px',
    color: '#333',
    margin: '0 0 5px 0',
    fontWeight: 'bold',
  },
  welcomeText: {
    fontSize: '16px',
    color: '#666',
    margin: 0,
  },
  headerActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  button: {
    padding: '12px 24px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  logoutButton: {
    padding: '12px 24px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  summaryContainer: {
    maxWidth: '1200px',
    margin: '0 auto 30px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  summaryIcon: {
    fontSize: '40px',
  },
  summaryContent: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '5px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  summaryValue: {
    fontSize: '28px',
    color: '#333',
    fontWeight: 'bold',
  },
  sectionHeader: {
    maxWidth: '1200px',
    margin: '0 auto 20px',
  },
  sectionTitle: {
    fontSize: '24px',
    color: '#333',
    margin: 0,
    fontWeight: '600',
  },
  noBookings: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '80px 40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  noBookingsIcon: {
    fontSize: '80px',
    marginBottom: '20px',
  },
  noBookingsTitle: {
    fontSize: '24px',
    color: '#333',
    margin: '0 0 10px 0',
  },
  noBookingsText: {
    fontSize: '16px',
    color: '#666',
    margin: '0 0 30px 0',
  },
  searchButton: {
    padding: '14px 40px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  bookingsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  bookingCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  bookingCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  bookingRoute: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '15px',
    flex: 1,
  },
  routeIcon: {
    fontSize: '32px',
    marginTop: '5px',
  },
  bookingTitle: {
    fontSize: '24px',
    color: '#333',
    margin: '0 0 8px 0',
    fontWeight: '600',
  },
  bookingId: {
    fontSize: '13px',
    color: '#999',
    fontFamily: 'monospace',
    backgroundColor: '#f5f5f5',
    padding: '4px 8px',
    borderRadius: '4px',
    display: 'inline-block',
  },
  bookingPrice: {
    textAlign: 'right',
  },
  priceLabel: {
    fontSize: '12px',
    color: '#666',
    marginBottom: '5px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  priceAmount: {
    fontSize: '28px',
    color: '#28a745',
    fontWeight: 'bold',
  },
  bookingDivider: {
    height: '1px',
    backgroundColor: '#e0e0e0',
    margin: '20px 0',
  },
  bookingDetails: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '25px',
  },
  detailSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '15px',
  },
  detailIcon: {
    fontSize: '20px',
    marginTop: '2px',
  },
  detailLabel: {
    fontSize: '12px',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '5px',
  },
  detailValue: {
    fontSize: '16px',
    color: '#333',
    fontWeight: '500',
  },
  seatsValue: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  seatBadge: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
  },
};

export default Dashboard;

