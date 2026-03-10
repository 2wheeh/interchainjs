/**
 * Adapter exports and factory
 */

export * from './base.js';
export * from './solana-1_18.js';

import { Solana118Adapter } from './solana-1_18.js';
import { ISolanaProtocolAdapter } from './base.js';
import { SolanaProtocolVersion } from '../types/protocol.js';

export function createSolanaAdapter(version: SolanaProtocolVersion = SolanaProtocolVersion.SOLANA_1_18): ISolanaProtocolAdapter {
  switch (version) {
    case SolanaProtocolVersion.SOLANA_1_18:
      return new Solana118Adapter();
    default:
      throw new Error(`Unsupported Solana protocol version: ${version}`);
  }
}
