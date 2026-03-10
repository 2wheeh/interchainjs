/**
 * BlockMeta type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { apiToNumber } from '../../../codec/converters.js';
import { BlockId, BlockIdCodec } from '../header/block-id.js';
import { BlockHeader, BlockHeaderCodec } from '../header/block-header.js';

export interface BlockMeta {
  readonly blockId: BlockId;
  readonly blockSize: number;
  readonly header: BlockHeader;
  readonly numTxs: number;
}

export const BlockMetaCodec = createCodec<BlockMeta>({
  blockId: {
    source: 'block_id',
    converter: (value: unknown) => BlockIdCodec.create(value)
  },
  blockSize: {
    source: 'block_size',
    converter: apiToNumber
  },
  header: {
    converter: (value: unknown) => BlockHeaderCodec.create(value)
  },
  numTxs: {
    source: 'num_txs',
    converter: apiToNumber
  }
});

export function createBlockMeta(data: unknown): BlockMeta {
  return BlockMetaCodec.create(data);
}