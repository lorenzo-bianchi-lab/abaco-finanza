// Numeric examples in the "Digital Euro" term (src/content/terms/digital-euro.mdx).
// The €3,000 holding limit is hypothetical (the ECB tested limits up to €3,000; none has been set).
const LIMIT = 3000;
// Incoming payment: amount above the limit flows to the linked bank account.
const receive = (balance, amount) => {
  const kept = Math.min(balance + amount, LIMIT);
  return { wallet: kept, toBank: balance + amount - kept };
};
// Outgoing payment: shortfall drawn from the linked bank account.
const pay = (balance, amount) => ({ fromWallet: Math.min(balance, amount), fromBank: Math.max(0, amount - balance) });

export default [
  { id: 'refund-wallet', text: '€2,600 + €900 refund: wallet fills up to €3,000', compute: () => receive(2600, 900).wallet, expected: 3000 },
  { id: 'refund-overflow', text: 'The remaining €500 flows to the bank account', compute: () => receive(2600, 900).toBank, expected: 500 },
  { id: 'scooter-wallet', text: '€3,200 payment: €3,000 from the digital euro balance', compute: () => pay(3000, 3200).fromWallet, expected: 3000 },
  { id: 'scooter-bank', text: '€3,200 payment: missing €200 drawn from the bank account', compute: () => pay(3000, 3200).fromBank, expected: 200 },
  // European Parliament plenary, July 9, 2026: 416 for, 169 against, 22 abstentions
  { id: 'ep-share', text: '416 of 607 members taking part: about 69%', compute: () => (416 / (416 + 169 + 22)) * 100, expected: 69, tolerance: 0.5 },
];
