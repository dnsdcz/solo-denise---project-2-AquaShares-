import {
  isConnected,
  getAddress,
  requestAccess,
  signTransaction,
} from '@stellar/freighter-api';
import { networkPassphrase } from './config';

export const connectWallet = async () => {
  if (await isConnected()) {
    try {
      // Prompts the user to connect
      await requestAccess();
      
      // Retrieves the address (public key)
      const addressData = await getAddress();
      
      // Handle different return types of Freighter API versions
      return addressData.address ? addressData.address : addressData;
    } catch (e) {
      console.error('Error getting public key from Freighter', e);
      return null;
    }
  } else {
    alert('Please install the Freighter wallet extension.');
    return null;
  }
};

export const signStellarTransaction = async (xdr) => {
  try {
    const response = await signTransaction(xdr, { networkPassphrase });
    
    if (response.error) {
      throw new Error(response.error);
    }
    
    // Freighter returns the base64 string in signedTxXdr (or sometimes signedTransaction in older v2 versions)
    const signedXdr = response.signedTxXdr || response.signedTransaction || response;
    
    if (typeof signedXdr !== 'string') {
      throw new Error("Invalid response format from Freighter");
    }

    return signedXdr;
  } catch (e) {
    console.error('Error signing transaction', e);
    throw e;
  }
};
