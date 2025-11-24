# How to Run the Application

## Option 1: Run with React Server (Recommended)

The React application requires `npm start` to run:

1. **Install dependencies** (first time only):
   ```bash
   cd "CAPSTONE 1"
   npm install
   ```

2. **Start the React development server**:
   ```bash
   npm start
   ```

3. The app will open automatically at `http://localhost:3000`

4. **Complete flow:**
   - Login at `/login`
   - Search for trips at `/search`
   - Select seats at `/seats/:tripId`
   - After booking confirmation, you'll be redirected to `/dashboard.html`

## Option 2: Open HTML Dashboard Directly (Without React)

If you only want to view the dashboard without running the React app:

1. **Navigate to the website folder:**
   ```
   CAPSTONE 1/website/
   ```

2. **Double-click `dashboard.html`** to open it in your browser

3. The dashboard will:
   - Read booking data from Local Storage (if any exists)
   - Display all bookings
   - Work independently of the React app

**Note:** If you open the HTML file directly, you won't be able to:
- Use the React app's login/search/seat selection features
- Make new bookings through the React interface
- But you CAN view existing bookings that were saved to Local Storage

## Option 3: Use Both Together

1. **Run React app** with `npm start` for booking functionality
2. **Open `website/dashboard.html` directly** in another browser tab to view bookings
3. Both share the same Local Storage, so bookings made in React will appear in the HTML dashboard

## Troubleshooting

### "File cannot be accessed" Error

If you get this error when redirecting:
- Make sure `npm start` is running
- The dashboard should be accessible at `http://localhost:3000/dashboard.html`
- If opening HTML directly, use the file in `website/dashboard.html`

### Local Storage Not Showing

- Both React app and HTML dashboard use the same Local Storage keys:
  - `bookings` - All booking data
  - `trips` - Trip information
  - `users` - User accounts
  - `currentUser` - Currently logged in user

- Make sure you're using the same browser (Local Storage is browser-specific)

## Quick Start Summary

**For full functionality (booking + dashboard):**
```bash
cd "CAPSTONE 1"
npm install  # First time only
npm start
```

**For dashboard only (view existing bookings):**
- Open `CAPSTONE 1/website/dashboard.html` directly in browser

