import React, { useState } from 'react';
import { buildInvestmentTransaction, submitSignedTransaction, getAccountBalances } from '../stellar/assets';
import { signStellarTransaction } from '../stellar/wallet';

const PondModal = ({ pond, publicKey, onClose }) => {
  const [amount, setAmount] = useState('100');
  const [isInvesting, setIsInvesting] = useState(false);

  const handleInvest = async () => {
    if (!publicKey) {
      alert('Please connect your wallet first.');
      return;
    }

    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      alert('Please enter a valid investment amount.');
      return;
    }

    try {
      setIsInvesting(true);

      // Check for sufficient XLM balance before building transaction
      const balances = await getAccountBalances(publicKey);
      const nativeBal = balances.find(b => b.asset_type === 'native');
      const requiredAmount = parseFloat(amount) + 2; // +2 XLM for base reserve and transaction fee

      if (!nativeBal || parseFloat(nativeBal.balance) < requiredAmount) {
        alert('Transaction failed: Not enough money. You do not have sufficient XLM to cover this investment amount plus network reserves.');
        setIsInvesting(false);
        return;
      }

      // Construct accurate transaction with payment
      const xdr = await buildInvestmentTransaction(publicKey, pond.assetCode, amount);
      
      // Request Freighter signature
      const signedXdr = await signStellarTransaction(xdr);
      
      // Submit to network
      await submitSignedTransaction(signedXdr);
      
      alert(`Successfully invested ${amount} XLM! Trustline created and payment sent for ${pond.assetCode}.`);
      onClose(); // Close modal on success
    } catch (e) {
      console.error(e);
      let errorMsg = e.message || String(e);
      if (e.response && e.response.data && e.response.data.extras) {
        errorMsg = JSON.stringify(e.response.data.extras.result_codes);
      }
      alert('Transaction failed: ' + errorMsg);
    } finally {
      setIsInvesting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <img src={pond.image} alt={pond.name} className="pond-image" style={{ height: '250px' }} />
        <h2 className="pond-title" style={{ fontSize: '2rem', marginTop: '1rem' }}>{pond.name}</h2>
        <p style={{ color: 'var(--text-muted)' }}>{pond.location}</p>

        <div style={{ margin: '1.5rem 0', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
          <h3 style={{ color: 'var(--accent-secondary)', marginBottom: '0.5rem' }}>Why it's Important</h3>
          <p style={{ color: 'var(--text-main)', lineHeight: '1.7' }}>
            {pond.details}
          </p>
        </div>

        <div className="pond-meta" style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Target Goal</div>
            <div style={{ fontWeight: 'bold' }}>{pond.goal.toLocaleString()} XLM</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--text-muted)' }}>Est. Return</div>
            <div style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{pond.estReturn}% / Harvest</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Investment Amount (XLM)
            </label>
            <input 
              type="number" 
              className="form-input" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              min="10"
              disabled={isInvesting}
            />
          </div>
          <button 
            className="btn btn-primary" 
            style={{ flex: 1, height: '48px', alignSelf: 'flex-end' }}
            onClick={handleInvest}
            disabled={isInvesting}
          >
            {isInvesting ? 'Processing Tx...' : `Invest ${amount} XLM`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PondModal;
