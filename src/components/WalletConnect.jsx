import React from 'react';
import { connectWallet } from '../stellar/wallet';

const WalletConnect = ({ publicKey, setPublicKey }) => {
  const handleConnect = async () => {
    const key = await connectWallet();
    if (key) {
      setPublicKey(key);
    }
  };

  const displayKey = publicKey
    ? `${publicKey.slice(0, 5)}...${publicKey.slice(-4)}`
    : 'Connect Wallet';

  return (
    <button
      className={`btn ${publicKey ? 'btn-outline' : 'btn-primary'}`}
      onClick={handleConnect}
    >
      {publicKey ? (
        <span>
          <span style={{ marginRight: '8px', color: '#00f0ff' }}>●</span>
          {displayKey}
        </span>
      ) : (
        'Connect Freighter'
      )}
    </button>
  );
};

export default WalletConnect;
