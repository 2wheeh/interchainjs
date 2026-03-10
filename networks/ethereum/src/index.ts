// networks/ethereum/src/index.ts

// Export types
export * from './types/index.js';

// Export query client
export * from './query/index.js';

// Export adapters
export * from './adapters/index.js';

// Export client factory
export * from './client-factory.js';

// Re-export shared RPC clients for convenience
export { HttpRpcClient, WebSocketRpcClient, HttpEndpoint, WebSocketEndpoint, ReconnectOptions } from '@interchainjs/utils';

// Export signers
export * from './signers/index.js';

// Export auth
export * from './auth/index.js';

// Export config
export * from './config/index.js';

// Export wallets
export * from './wallets/index.js';

// Export utils
export * from './utils/index.js';

// Export providers
export * from './providers/index.js';

// Re-export common error types for convenience
export {
  QueryClientError,
  NetworkError,
  TimeoutError,
  ConnectionError,
  ParseError,
  InvalidResponseError,
  SubscriptionError,
  ProtocolError,
  ErrorCode,
  ErrorCategory
} from '@interchainjs/types';