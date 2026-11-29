// Set address AND confirmed only after the author confirms this exact pair.
// Network selection is explicit even where two networks share an address format.
const evmAddress = '0xee3D7374628c9A170b083E7d538e945DB17003d9';
const solanaAddress = 'ADmkm34yLhV9yS8ne1ymKj7SyRW4oQhc5x3U8wD1XGJv';

export const pairs = [
  { token: 'USDT', network: 'TRON (TRC-20)', asset: 'USDT', address: 'TUhzdkAXQqwYP5Puoe1sigA7EyQCFdoxds', confirmed: true },
  { token: 'USDT', network: 'BNB Smart Chain (BEP-20)', asset: 'Binance-Peg USDT', address: evmAddress, confirmed: true },
  { token: 'USDT', network: 'Ethereum (ERC-20)', asset: 'USDT', address: evmAddress, confirmed: true },
  { token: 'USDT', network: 'Solana', asset: 'USDT', address: solanaAddress, confirmed: true },
  { token: 'USDC', network: 'Base', asset: 'Native USDC', address: evmAddress, confirmed: true },
  { token: 'USDC', network: 'Polygon PoS', asset: 'Native USDC', address: evmAddress, confirmed: true },
  { token: 'USDC', network: 'Solana', asset: 'Native USDC', address: solanaAddress, confirmed: true },
  { token: 'BTC', network: 'Bitcoin mainnet', asset: 'BTC (on-chain)', address: 'bc1ql05tnqgw5zmfjtka86vuv49g3cflcnx37smcgk', confirmed: true },
  { token: 'ETH', network: 'Ethereum mainnet', asset: 'ETH', address: evmAddress, confirmed: true },
  { token: 'ETH', network: 'Base', asset: 'ETH', address: evmAddress, confirmed: true }
];
