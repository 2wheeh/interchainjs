/**
 * EvidenceList type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { createArrayConverter } from '../../../codec/converters.js';

// Import nested types
import { Evidence, EvidenceCodec } from './evidence.js';

export interface EvidenceList {
  readonly evidence: readonly Evidence[];
}

export const EvidenceListCodec = createCodec<EvidenceList>({
  evidence: createArrayConverter(EvidenceCodec)
});

export function createEvidenceList(data: unknown): EvidenceList {
  return EvidenceListCodec.create(data);
}