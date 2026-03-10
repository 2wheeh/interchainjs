/**
 * QueryProof type and creator
 */

/**
 * Common ABCI response types using codec pattern
 */

import { createCodec } from '../../../codec/index.js';
import { 
  apiToNumber, 
  maybeBase64ToBytes, 
  base64ToBytes,
  ensureString,
  createArrayConverter
} from '../../../codec/converters.js';

// Import dependencies from same module
import { ProofOp, ProofOpCodec } from './proof-op.js';

export interface QueryProof {
  readonly ops: readonly ProofOp[];
}

export const QueryProofCodec = createCodec<QueryProof>({
  ops: createArrayConverter(ProofOpCodec)
});

export function createQueryProof(data: unknown): QueryProof {
  return QueryProofCodec.create(data);
}
