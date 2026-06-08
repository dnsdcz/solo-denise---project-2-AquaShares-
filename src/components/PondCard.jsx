import React from 'react';

const PondCard = ({ pond, onViewDetails }) => {
  const progress = (pond.raised / pond.goal) * 100;

  return (
    <div className="pond-card glass-panel slide-up">
      <img src={pond.image} alt={pond.name} className="pond-image" />
      
      <h3 className="pond-title">{pond.name}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        {pond.location}
      </p>
      
      <div style={{ marginTop: '1rem' }}>
        <div className="pond-meta">
          <span>{pond.raised.toLocaleString()} XLM Raised</span>
          <span>{pond.goal.toLocaleString()} XLM Goal</span>
        </div>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${Math.min(progress, 100)}%` }}></div>
        </div>
        <div className="pond-meta" style={{ marginTop: '0.5rem' }}>
          <span style={{ color: 'var(--accent-secondary)' }}>{progress.toFixed(1)}% Funded</span>
          <span>Est. Return: {pond.estReturn}%</span>
        </div>
      </div>

      <button 
        className="btn btn-primary" 
        style={{ marginTop: '1.5rem', width: '100%' }}
        onClick={onViewDetails}
      >
        View Details & Invest
      </button>
    </div>
  );
};

export default PondCard;
