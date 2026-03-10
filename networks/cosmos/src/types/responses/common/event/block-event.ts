import { createCodec } from '../../../codec/index.js';
import { createBlock } from '../block/block.js';
import { Block } from '../block/block.js';

export interface BlockEvent {
  readonly block: Block;
}

export const BlockEventCodec = createCodec<BlockEvent>({
  block: (v: unknown) => createBlock(v)
});

export function createBlockEvent(data: unknown): BlockEvent {
  return BlockEventCodec.create(data);
}