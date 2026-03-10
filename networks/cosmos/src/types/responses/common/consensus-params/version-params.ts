/**
 * VersionParams type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber, ensureString } from '../../../codec/converters.js';

export interface VersionParams {
  readonly appVersion?: number;
}

// Codec
export const VersionParamsCodec = createCodec<VersionParams>({
  appVersion: { source: 'app', converter: ensureNumber }
});

// Factory function
export function createVersionParams(data: unknown): VersionParams {
  return VersionParamsCodec.create(data);
}
