import { server, POND_ISSUER_PUBLIC_KEY, networkPassphrase } from './config';
import { Asset, TransactionBuilder, Operation, Memo } from 'stellar-sdk';

/**
 * Fetch account balances
 */
export const getAccountBalances = async (publicKey) => {
  try {
    const account = await server.loadAccount(publicKey);
    return account.balances;
  } catch (e) {
    console.error('Error fetching account balances', e);
    return [];
  }
};

/**
 * Fetch investment history from the blockchain
 */
export const getInvestmentHistory = async (publicKey) => {
  try {
    // Fetch recent transactions for the user
    const txResponse = await server.transactions().forAccount(publicKey).order('desc').limit(20).call();
    const history = [];

    for (let tx of txResponse.records) {
      if (tx.memo_type === 'text' && tx.memo) {
        // Fetch operations to confirm it contains a payment to the issuer
        const ops = await tx.operations();
        const paymentOp = ops.records.find(
          op => op.type === 'payment' && op.to === POND_ISSUER_PUBLIC_KEY
        );

        if (paymentOp) {
          history.push({
            id: tx.id,
            date: new Date(tx.created_at).toLocaleDateString(),
            assetCode: tx.memo, // We stored the pond asset code in the memo
            amount: paymentOp.amount,
            hash: tx.hash
          });
        }
      }
    }
    return history;
  } catch (e) {
    console.error('Error fetching history', e);
    return [];
  }
};

/**
 * Create an investment transaction that:
 * 1. Adds a trustline for the POND asset.
 * 2. Sends the exact XLM amount to the pond issuer's address.
 * 3. Attaches a memo identifying the pond.
 */
export const buildInvestmentTransaction = async (publicKey, assetCode, amountXlm) => {
  const account = await server.loadAccount(publicKey);
  const asset = new Asset(assetCode, POND_ISSUER_PUBLIC_KEY);

  const transaction = new TransactionBuilder(account, {
    fee: await server.fetchBaseFee(),
    networkPassphrase,
  })
    .addMemo(Memo.text(assetCode))
    .addOperation(
      Operation.changeTrust({
        asset,
      })
    )
    .addOperation(
      Operation.payment({
        destination: POND_ISSUER_PUBLIC_KEY,
        asset: Asset.native(), // XLM
        amount: amountXlm.toString(), // Must be string
      })
    )
    .setTimeout(60)
    .build();

  return transaction.toXDR();
};

/**
 * Submit a signed transaction XDR to the network
 */
export const submitSignedTransaction = async (signedXdr) => {
  // In stellar-sdk v12+, submitTransaction can take the raw base64 string directly.
  // This avoids serialization bugs that can cause Axios Network Errors.
  return await server.submitTransaction(signedXdr);
};
