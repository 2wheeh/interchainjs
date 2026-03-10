/**
 * EncodedAbciQueryParams type and creator
 */

/**
 * ABCI request parameter types and codecs
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber, ensureBoolean } from '../../../codec/converters.js';
import { toHex } from '@interchainjs/utils';

// Encoded request types (what gets sent over RPC)
export interface EncodedAbciQueryParams {
  readonly path: string;
  readonly data: string;  // hex string
  readonly height?: string;  // string number
  readonly prove?: boolean;
}
