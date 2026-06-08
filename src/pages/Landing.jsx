import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="container fade-in" style={{ paddingTop: '4rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', letterSpacing: '-1px' }}>
        Welcome to <span className="text-gradient">AquaShares</span>
      </h1>
      
      <p style={{ 
        fontSize: '1.25rem', 
        color: 'var(--text-muted)', 
        maxWidth: '700px', 
        margin: '0 auto 3rem auto',
        lineHeight: '1.8'
      }}>
        Micro-Equity in Fishponds tokenizes Philippine aquaculture. 
        Invest small amounts, support local farmers, and earn returns from every harvest.
        Powered by the Stellar blockchain for transparency and low fees.
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/dashboard" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          Explore Fishponds
        </Link>
        <a href="#how-it-works" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          How it Works
        </a>
      </div>

      <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'left' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Fractional Ownership</h3>
          <p style={{ color: 'var(--text-muted)' }}>Buy shares in active fishponds for as little as 100 XLM. Accessible investing for everyone.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Real Yield</h3>
          <p style={{ color: 'var(--text-muted)' }}>Earn dividends directly to your Stellar wallet whenever a fishpond harvest is completed and sold.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Empower Farmers</h3>
          <p style={{ color: 'var(--text-muted)' }}>Provide much-needed capital to local operators, improving infrastructure and yields.</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
