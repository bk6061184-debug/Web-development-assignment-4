import React, { useState, useEffect } from 'react';

function App() {
  // State declarations
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [totalClicks, setTotalClicks] = useState(0);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [userFeedback, setUserFeedback] = useState('');

  // Component Load Message - runs only once
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  // Inline styles based on theme
  const appStyles = {
    app: {
      backgroundColor: darkModeEnabled ? '#1a1a1a' : '#f0f2f5',
      color: darkModeEnabled ? '#ffffff' : '#000000',
      minHeight: '100vh',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      transition: 'all 0.3s ease'
    },
    container: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      color: darkModeEnabled ? '#61dafb' : '#282c34',
      marginBottom: '30px',
      fontSize: '2.5em'
    },
    card: {
      backgroundColor: darkModeEnabled ? '#2d2d2d' : '#ffffff',
      borderRadius: '10px',
      padding: '20px',
      marginBottom: '20px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      border: darkModeEnabled ? '1px solid #404040' : 'none'
    },
    cardTitle: {
      color: darkModeEnabled ? '#61dafb' : '#282c34',
      marginBottom: '15px',
      fontSize: '1.5em',
      borderBottom: darkModeEnabled ? '2px solid #404040' : '2px solid #e0e0e0',
      paddingBottom: '10px'
    },
    status: {
      fontSize: '1.1em',
      margin: '10px 0',
      padding: '10px',
      backgroundColor: darkModeEnabled ? '#404040' : '#f8f9fa',
      borderRadius: '5px'
    },
    button: {
      backgroundColor: darkModeEnabled ? '#61dafb' : '#007bff',
      color: darkModeEnabled ? '#000000' : '#ffffff',
      border: 'none',
      padding: '12px 24px',
      fontSize: '1em',
      borderRadius: '5px',
      cursor: 'pointer',
      margin: '5px 0',
      transition: 'all 0.3s ease',
      fontWeight: 'bold'
    },
    input: {
      width: '100%',
      padding: '12px',
      fontSize: '1em',
      borderRadius: '5px',
      border: darkModeEnabled ? '1px solid #404040' : '1px solid #ced4da',
      backgroundColor: darkModeEnabled ? '#404040' : '#ffffff',
      color: darkModeEnabled ? '#ffffff' : '#000000',
      marginBottom: '10px'
    },
    feedbackDisplay: {
      backgroundColor: darkModeEnabled ? '#404040' : '#f8f9fa',
      padding: '15px',
      borderRadius: '5px',
      marginTop: '10px',
      minHeight: '50px',
      border: darkModeEnabled ? '1px solid #505050' : '1px solid #e0e0e0'
    },
    footer: {
      textAlign: 'center',
      marginTop: '30px',
      color: darkModeEnabled ? '#888888' : '#666666',
      fontSize: '0.9em'
    }
  };

  return (
    <div style={appStyles.app}>
      <div style={appStyles.container}>
        <h1 style={appStyles.header}>Student Interaction Panel</h1>

        {/* Login Status Section */}
        <div style={appStyles.card}>
          <h2 style={appStyles.cardTitle}>🔐 Login Status</h2>
          <div style={appStyles.status}>
            <strong>Status:</strong> {userLoggedIn ? 'User Logged In' : 'User Logged Out'}
          </div>
          <button 
            style={appStyles.button}
            onClick={() => setUserLoggedIn(!userLoggedIn)}
          >
            {userLoggedIn ? 'Logout' : 'Login'}
          </button>
        </div>

        {/* Click Counter Section */}
        <div style={appStyles.card}>
          <h2 style={appStyles.cardTitle}>🖱️ Click Counter</h2>
          <div style={appStyles.status}>
            <strong>Total Clicks:</strong> {totalClicks}
          </div>
          <button 
            style={appStyles.button}
            onClick={() => setTotalClicks(totalClicks + 1)}
          >
            Click Me
          </button>
        </div>

        {/* Theme Switcher Section */}
        <div style={appStyles.card}>
          <h2 style={appStyles.cardTitle}>🎨 Theme Switcher</h2>
          <div style={appStyles.status}>
            <strong>Current Theme:</strong> {darkModeEnabled ? 'Dark' : 'Light'}
          </div>
          <button 
            style={{
              ...appStyles.button,
              backgroundColor: darkModeEnabled ? '#f0f2f5' : '#333',
              color: darkModeEnabled ? '#000' : '#fff'
            }}
            onClick={() => setDarkModeEnabled(!darkModeEnabled)}
          >
            Switch to {darkModeEnabled ? 'Light' : 'Dark'} Theme
          </button>
        </div>

        {/* Feedback Section */}
        <div style={appStyles.card}>
          <h2 style={appStyles.cardTitle}>💬 Feedback Input</h2>
          <input
            type="text"
            style={appStyles.input}
            placeholder="Enter your feedback here..."
            value={userFeedback}
            onChange={(e) => setUserFeedback(e.target.value)}
          />
          <div>
            <strong>Live Feedback:</strong>
            <div style={appStyles.feedbackDisplay}>
              {userFeedback || '✨ No feedback entered yet...'}
            </div>
          </div>
        </div>

        <div style={appStyles.footer}>
          <p>📢 Check browser console for "Component Loaded" message</p>
          <p>✨ All features implemented with React Hooks (useState & useEffect)</p>
        </div>
      </div>
    </div>
  );
}

export default App;
