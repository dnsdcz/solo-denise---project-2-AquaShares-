import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import WalletConnect from './components/WalletConnect';

function App() {
  const [publicKey, setPublicKey] = useState(null);

  return (
    <Router>
      <div className="app-wrapper">
        <div className="bg-overlay"></div>
        <div className="container">
          <nav className="navbar">
            <Link to="/" className="logo text-gradient">
              AquaShares
            </Link>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Link to="/dashboard" style={{ fontWeight: 500, color: 'var(--text-main)' }}>Dashboard</Link>
              <WalletConnect publicKey={publicKey} setPublicKey={setPublicKey} />
            </div>
          </nav>
          
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard publicKey={publicKey} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
