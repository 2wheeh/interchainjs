/**
 * Block request parameters
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber } from '../../../codec/converters.js';
import { EncodedBlockParams } from './encoded-block-params.js';

export interface BlockParams {
  readonly height?: number;
}

// Codec for encoding block parameters
export const BlockParamsCodec = createCodec<EncodedBlockParams>({
  height: {
    converter: (value: unknown) => {
      if (value === undefined || value === null) return undefined;
      return String(ensureNumber(value));
    }
  }
});

// Creator function that encodes the parameters
export function encodeBlockParams(params: BlockParams): EncodedBlockParams {
  return BlockParamsCodec.create(params);
}