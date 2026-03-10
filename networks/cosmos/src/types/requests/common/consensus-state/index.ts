import { ConsensusStateParams } from './consensus-state-params.js';
import { EncodedConsensusStateParams } from './encoded-consensus-state-params.js';

export { ConsensusStateParams } from './consensus-state-params.js';
export { EncodedConsensusStateParams } from './encoded-consensus-state-params.js';

export function encodeConsensusStateParams(params: ConsensusStateParams): EncodedConsensusStateParams {
  // No encoding needed for empty params
  return params;
}