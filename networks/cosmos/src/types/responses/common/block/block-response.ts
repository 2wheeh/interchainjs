/**
 * BlockResponse type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { ensureBytes, ensureNumber, createArrayConverter } from '../../../codec/converters.js';

// Import dependencies from same module
import { Block, BlockCodec } from './block.js';
import { BlockId } from '../header/block-id.js';
import { BlockIdCodec } from '../header/block-id.js';

export interface BlockResponse {
  readonly blockId: BlockId;
  readonly block: Block;
}

export const BlockResponseCodec = createCodec<BlockResponse>({
  blockId: {
    source: 'block_id',
    converter: (value: unknown) => BlockIdCodec.create(value)
  },
  block: {
    source: 'block',
    converter: (value: unknown) => BlockCodec.create(value)
  }
});

export function createBlockResponse(data: unknown): BlockResponse {
  return BlockResponseCodec.create(data);
}
