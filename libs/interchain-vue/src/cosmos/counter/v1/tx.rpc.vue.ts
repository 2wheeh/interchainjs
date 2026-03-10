import { buildUseVueMutation } from "../../../vue-query.js";
import { MsgIncreaseCounter } from "./tx.js";
import { increaseCount } from "./tx.rpc.func.js";
/**
 * IncreaseCount increments the counter by the specified amount.
 * @name useIncreaseCount
 * @package cosmos.counter.v1
 * @see proto service: cosmos.counter.v1.IncreaseCount
 */
export const useIncreaseCount = buildUseVueMutation<MsgIncreaseCounter, Error>({
  builderMutationFn: increaseCount
});