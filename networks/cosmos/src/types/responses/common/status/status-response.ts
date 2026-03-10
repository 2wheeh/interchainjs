/**
 * StatusResponse type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber, ensureBigInt, ensureBoolean, ensureBytes, ensureDate, base64ToBytes } from '../../../codec/converters.js';

// Import dependencies from same module
import { NodeInfo, NodeInfoCodec } from './node-info.js';
import { SyncInfo, SyncInfoCodec } from './sync-info.js';
import { Validator, ValidatorCodec } from './validator.js';

export interface StatusResponse {
  readonly nodeInfo: NodeInfo;
  readonly syncInfo: SyncInfo;
  readonly validatorInfo: Validator;
}

export const StatusResponseCodec = createCodec<StatusResponse>({
  nodeInfo: { 
    source: 'node_info',
    converter: (value: unknown) => NodeInfoCodec.create(value)
  },
  syncInfo: { 
    source: 'sync_info',
    converter: (value: unknown) => SyncInfoCodec.create(value)
  },
  validatorInfo: { 
    source: 'validator_info',
    converter: (value: unknown) => ValidatorCodec.create(value || {})
  }
});

// Creator function
export function createStatusResponse(data: unknown): StatusResponse {
  return StatusResponseCodec.create(data);
}
