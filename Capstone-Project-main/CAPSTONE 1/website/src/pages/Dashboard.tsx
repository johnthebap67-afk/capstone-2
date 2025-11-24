import React, { useEffect, useMemo, useState } from "react";

type Booking = {
  id: string;
  from: string;
  to: string;
  date: string;
  seats: string;
  totalPrice: number;
  paymentMethod: string;
  status: string;
  bookingDate: string;
};

export default function Dashboard(): JSX.Element {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("bookings");
      const list: Booking[] = raw ? JSON.parse(raw) : [];
      setBookings(list.reverse());
    } catch (_) {
      setBookings([]);
    }
  }, []);

  const hasBookings = useMemo(() => bookings && bookings.length > 0, [bookings]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
        {!hasBookings && (
          <div className="bg-white rounded-xl shadow p-6 text-gray-600">No bookings yet.</div>
        )}
        {hasBookings && (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-xl shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-lg">
                      {b.from} → {b.to}
                    </div>
                    <div className="text-gray-600 text-sm">{new Date(b.date).toLocaleDateString()}</div>
                  </div>
                  <div className="text-primary font-extrabold text-xl">UGX {Number(b.totalPrice || 0).toLocaleString()}</div>
                </div>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500">Seats: </span>
                    <span className="font-medium">{b.seats}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Payment: </span>
                    <span className="font-medium capitalize">{b.paymentMethod}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Status: </span>
                    <span className="font-medium text-green-600">{b.status}</span>
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-500">Booking ID: {b.id} • {new Date(b.bookingDate).toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


