/**
 * Main exports for @interchainjs/solana
 */

export * from './types/index.js';
export * from './query/index.js';
export * from './adapters/index.js';
export * from './client-factory.js';
export * from './signers/index.js';
export * from './workflows/index.js';
export * from './keypair.js';
export * from './transaction.js';
export * from './utils/index.js';
export * from './helpers/index.js';
export * from './events/index.js';

// Re-export shared RPC clients for convenience
export { HttpRpcClient, HttpEndpoint } from '@interchainjs/utils';

// Main exports for easy usage
export {
  createSolanaQueryClient,
  SolanaClientFactory,
  type SolanaClientOptions,
  createSolanaEventClient,
  createSolanaClients,
  createSolanaUnifiedClient,
  type SolanaWebSocketClientOptions
} from './client-factory.js';
