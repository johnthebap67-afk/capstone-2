import React, { useMemo, useState } from "react";

type PaymentMethod = "card" | "mtn" | "airtel";

type BookingRecord = {
  id: string;
  from: string;
  to: string;
  date: string;
  seats: string; // comma-separated
  totalPrice: number;
  paymentMethod: PaymentMethod | string;
  status: "confirmed";
  bookingDate: string; // ISO
};

function formatCurrency(amount: number): string {
  return `UGX ${Number(amount || 0).toLocaleString()}`;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "-";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return dateStr;
  }
}

export default function Payment(): JSX.Element {
  const search = typeof window !== "undefined" ? window.location.search : "";
  const params = useMemo(() => new URLSearchParams(search), [search]);

  const from = params.get("from") || "Kampala";
  const to = params.get("to") || "-";
  const date = params.get("date") || "";
  const seatsParam = params.get("seats") || ""; // comma-separated
  const totalParam = Number(params.get("total") || 0);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  // Mobile money
  const [phone, setPhone] = useState("");

  const onSubmit = async () => {
    if (isProcessing) return;
    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    // Basic validation
    if (paymentMethod === "card") {
      const digits = cardNumber.replace(/\s+/g, "");
      if (!/^\d{12,19}$/.test(digits)) {
        alert("Enter a valid card number");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        alert("Enter a valid expiry in MM/YY");
        return;
      }
      if (!/^\d{3,4}$/.test(cardCvv)) {
        alert("Enter a valid CVV");
        return;
      }
    } else {
      if (!/^0\d{8,9}$/.test(phone)) {
        alert("Enter a valid phone number");
        return;
      }
    }

    setIsProcessing(true);
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 2000));

    const booking: BookingRecord = {
      id: `BK${Date.now()}`,
      from,
      to,
      date,
      seats: seatsParam,
      totalPrice: totalParam,
      paymentMethod: paymentMethod || "",
      status: "confirmed",
      bookingDate: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem("bookings");
      const list: BookingRecord[] = raw ? JSON.parse(raw) : [];
      list.push(booking);
      localStorage.setItem("bookings", JSON.stringify(list));
    } catch (_) {}

    alert("Payment successful! Your booking is confirmed.");
    // Redirect to dashboard
    if (typeof window !== "undefined") {
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">Complete Your Payment</h1>

        {/* Summary */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Payment Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Route</span>
              <span className="font-semibold">{from} → {to}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date</span>
              <span className="font-semibold">{formatDate(date)}</span>
            </div>
            <div className="flex justify-between md:col-span-2">
              <span className="text-gray-600">Seats</span>
              <span className="font-semibold">{seatsParam || "-"}</span>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-extrabold text-primary">{formatCurrency(totalParam)}</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Select Payment Method</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <label className="border rounded-lg p-4 cursor-pointer hover:shadow transition flex items-center gap-3">
              <input
                type="radio"
                name="method"
                value="card"
                className="peer hidden"
                onChange={() => setPaymentMethod("card")}
                checked={paymentMethod === "card"}
              />
              <span className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center">💳</span>
              <span className="font-medium">Card</span>
            </label>
            <label className="border rounded-lg p-4 cursor-pointer hover:shadow transition flex items-center gap-3">
              <input
                type="radio"
                name="method"
                value="mtn"
                className="peer hidden"
                onChange={() => setPaymentMethod("mtn")}
                checked={paymentMethod === "mtn"}
              />
              <span className="w-10 h-10 rounded bg-yellow-400/20 text-yellow-600 flex items-center justify-center">📱</span>
              <span className="font-medium">MTN MoMo</span>
            </label>
            <label className="border rounded-lg p-4 cursor-pointer hover:shadow transition flex items-center gap-3">
              <input
                type="radio"
                name="method"
                value="airtel"
                className="peer hidden"
                onChange={() => setPaymentMethod("airtel")}
                checked={paymentMethod === "airtel"}
              />
              <span className="w-10 h-10 rounded bg-red-500/10 text-red-500 flex items-center justify-center">📱</span>
              <span className="font-medium">Airtel Money</span>
            </label>
          </div>

          {/* Forms */}
          {paymentMethod === "card" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1" htmlFor="cardNumber">
                  Card Number
                </label>
                <input
                  id="cardNumber"
                  type="text"
                  inputMode="numeric"
                  placeholder="1234 5678 9012 3456"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1" htmlFor="cardExpiry">
                    Expiry
                  </label>
                  <input
                    id="cardExpiry"
                    type="text"
                    placeholder="MM/YY"
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1" htmlFor="cardCvv">
                    CVV
                  </label>
                  <input
                    id="cardCvv"
                    type="password"
                    placeholder="123"
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {(paymentMethod === "mtn" || paymentMethod === "airtel") && (
            <div className="space-y-2">
              <div>
                <label className="block text-sm text-gray-700 mb-1" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="e.g. 07XXXXXXXX"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <p className="text-xs text-gray-500">
                {paymentMethod === "mtn"
                  ? "An MTN Mobile Money prompt will be sent to your phone."
                  : "An Airtel Money prompt will be sent to your phone."}
              </p>
            </div>
          )}

          <button
            onClick={onSubmit}
            disabled={isProcessing || !paymentMethod}
            className="mt-6 w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {isProcessing ? "Processing..." : `Pay ${formatCurrency(totalParam)}`}
          </button>
        </div>
      </div>
    </div>
  );
}


