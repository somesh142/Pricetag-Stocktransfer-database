// ============================================================
// PRICELYNK — Firebase Configuration
// Replace these values with YOUR Firebase project credentials
// ============================================================
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Outlet definitions — edit names to match your actual outlets
const OUTLETS = [
  { id: "outlet1", name: "Outlet 1 — Main Branch" },
  { id: "outlet2", name: "Outlet 2 — North" },
  { id: "outlet3", name: "Outlet 3 — South" },
  { id: "outlet4", name: "Outlet 4 — East" }
];

// Export for module use or attach to window for plain HTML
if (typeof module !== "undefined") {
  module.exports = { FIREBASE_CONFIG, OUTLETS };
} else {
  window.FIREBASE_CONFIG = FIREBASE_CONFIG;
  window.OUTLETS = OUTLETS;
}
