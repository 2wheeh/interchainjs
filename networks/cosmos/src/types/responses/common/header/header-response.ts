/**
 * HeaderResponse type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber, ensureString, ensureBytes, ensureDate } from '../../../codec/converters.js';

// Import dependencies from same module
import { BlockHeader } from '../header/block-header.js';
import { BlockHeaderCodec } from '../header/block-header.js';

export interface HeaderResponse {
  readonly header: BlockHeader;
}

export const HeaderResponseCodec = createCodec<HeaderResponse>({
  header: { 
    source: 'header',
    converter: (value: unknown) => BlockHeaderCodec.create(value || {})
  }
});

export function createHeaderResponse(data: unknown): HeaderResponse {
  return HeaderResponseCodec.create(data);
}
