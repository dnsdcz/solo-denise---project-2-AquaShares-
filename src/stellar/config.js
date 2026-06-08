import { Horizon, Networks } from 'stellar-sdk';

// Using Testnet for development
export const isTestnet = true;
export const networkPassphrase = isTestnet ? Networks.TESTNET : Networks.PUBLIC;
export const horizonUrl = isTestnet ? 'https://horizon-testnet.stellar.org' : 'https://horizon.stellar.org';

export const server = new Horizon.Server(horizonUrl);

// Example issuer for the POND token
// In a real app, this would be the actual issuer account of the fishpond operators
export const POND_ISSUER_PUBLIC_KEY = 'GCDDW5YOAADZ2IBRLM5WZ2EW7MLSRRA47WXVLL2WNMVDRHT7UUVV34H5'; // Valid Testnet address
