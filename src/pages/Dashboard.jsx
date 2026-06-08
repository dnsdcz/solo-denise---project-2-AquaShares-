import React, { useEffect, useState } from 'react';
import PondCard from '../components/PondCard';
import PondModal from '../components/PondModal';
import { getAccountBalances, getInvestmentHistory } from '../stellar/assets';

// Mock Data
const PONDS = [
  {
    id: 1,
    name: "AquaFarm Alpha - Bulacan",
    location: "Bulacan, Philippines",
    goal: 50000,
    raised: 32500,
    estReturn: 12.5,
    assetCode: "POND1",
    image: "/milkfish_pond.png",
    details: "This milkfish farm uses advanced water circulation systems to maintain high oxygen levels, resulting in a 20% faster growth rate. By investing, you provide essential capital to purchase sustainable feeds and maintain the aeration equipment, directly supporting local food security while generating a steady yield."
  },
  {
    id: 2,
    name: "Blue Water Tilapia - Pampanga",
    location: "Pampanga, Philippines",
    goal: 25000,
    raised: 5000,
    estReturn: 14.0,
    assetCode: "POND2",
    image: "/tilapia_hatchery.png",
    details: "Our modern tilapia hatchery supplies fingerlings to over 50 local farmers. Capital raised will be used to expand the nursing ponds and install solar-powered water pumps. This project is highly important for the local aquaculture supply chain and offers excellent returns due to high market demand."
  },
  {
    id: 3,
    name: "Coastal Shrimp Coop",
    location: "Cebu, Philippines",
    goal: 100000,
    raised: 95000,
    estReturn: 18.2,
    assetCode: "POND3",
    image: "/shrimp_farm.png",
    details: "An intensive coastal shrimp farm utilizing biofloc technology for sustainable, high-density farming. Your investment helps the cooperative purchase bulk probiotics and upgrade harvesting equipment. This method reduces environmental impact significantly while maximizing the harvest value, offering premium returns."
  }
];

const Dashboard = ({ publicKey }) => {
  const [balances, setBalances] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPond, setSelectedPond] = useState(null);

  const fetchBlockchainData = () => {
    if (publicKey) {
      setLoading(true);
      Promise.all([
        getAccountBalances(publicKey),
        getInvestmentHistory(publicKey)
      ]).then(([bal, hist]) => {
        setBalances(bal);
        setHistory(hist);
      }).finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    fetchBlockchainData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publicKey]);

  const handleClaim = () => {
    alert('Harvest dividend claimed successfully! XLM has been deposited to your account.');
  };

  const handleModalClose = () => {
    setSelectedPond(null);
    // Refresh data after modal closes (in case an investment was made)
    fetchBlockchainData();
  };

  return (
    <div className="container fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', letterSpacing: '-0.5px' }}>
            Investment <span className="text-gradient">Opportunities</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Discover and fund vetted aquaculture projects across the Philippines.
          </p>
        </div>
      </div>

      <div className="pond-grid">
        {PONDS.map((pond) => (
          <PondCard key={pond.id} pond={pond} onViewDetails={() => setSelectedPond(pond)} />
        ))}
      </div>
      
      {publicKey && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '4rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Your Portfolio</h3>
            {loading ? (
              <p style={{ color: 'var(--text-muted)' }}>Fetching from Stellar...</p>
            ) : (
              <div>
                {balances.filter(b => b.asset_type !== 'native').length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {balances.filter(b => b.asset_type !== 'native').map(b => (
                      <li key={b.asset_code} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border-glass)' }}>
                        <span><strong>{b.asset_code}</strong> Shares</span>
                        <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }} onClick={handleClaim}>
                          Claim Harvest
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>You don't own any fishpond shares yet. Invest above to buy tokens.</p>
                )}
              </div>
            )}
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Recent Investments</h3>
            {loading ? (
              <p style={{ color: 'var(--text-muted)' }}>Fetching from Stellar...</p>
            ) : (
              <div>
                {history.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {history.map(item => (
                      <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border-glass)' }}>
                        <div>
                          <strong style={{ color: 'var(--accent-primary)' }}>{item.amount} XLM</strong>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.date}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <strong>{PONDS.find(p => p.assetCode === item.assetCode)?.name || item.assetCode}</strong>
                          <div style={{ fontSize: '0.8rem' }}>
                            <a href={`https://testnet.stellarchain.io/tx/${item.hash}`} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-secondary)' }}>View Tx</a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No recent investments found on the blockchain.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {selectedPond && (
        <PondModal 
          pond={selectedPond} 
          publicKey={publicKey} 
          onClose={handleModalClose} 
        />
      )}
    </div>
  );
};

export default Dashboard;
