import React, { useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import Popup from './components/Popup';

function App() {
  return (
    <Router>
      <Main />
    </Router>
  );
}

function Main() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/test') {
      // Popup is handled by widget.js
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <h1 className="text-3xl font-bold text-gray-800">My Main App</h1>
    </div>
  );
}

export default App;