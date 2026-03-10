/**
 * ValidatorParams type and creator
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber, ensureString } from '../../../codec/converters.js';

export interface ValidatorParams {
  readonly pubKeyTypes: readonly string[];
}

// Codec
export const ValidatorParamsCodec = createCodec<ValidatorParams>({
  pubKeyTypes: { source: 'pub_key_types' }
});

// Factory function
export function createValidatorParams(data: unknown): ValidatorParams {
  return ValidatorParamsCodec.create(data);
}
