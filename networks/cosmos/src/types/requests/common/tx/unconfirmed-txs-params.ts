/**
 * UnconfirmedTxsParams type and encoder
 */

import { createCodec } from '../../../codec/index.js';
import { ensureNumber } from '../../../codec/converters.js';
import { EncodedUnconfirmedTxsParams } from './encoded-unconfirmed-txs-params.js';

export interface UnconfirmedTxsParams {
  readonly limit?: number;
}

export const UnconfirmedTxsParamsCodec = createCodec<EncodedUnconfirmedTxsParams>({
  limit: {
    converter: (value: unknown) => {
      if (value === undefined || value === null) return undefined;
      return String(ensureNumber(value));
    }
  }
});

export function encodeUnconfirmedTxsParams(params: UnconfirmedTxsParams): EncodedUnconfirmedTxsParams {
  return UnconfirmedTxsParamsCodec.create(params);
}