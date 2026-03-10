import { buildUseMutation } from "../../../react-query.js";
import { MsgLoadTest } from "./tx.js";
import { loadTest } from "./tx.rpc.func.js";
/**
 * LoadTest defines a method for executing a sequence of load test operations.
 * @name useLoadTest
 * @package cosmos.benchmark.v1
 * @see proto service: cosmos.benchmark.v1.LoadTest
 */
export const useLoadTest = buildUseMutation<MsgLoadTest, Error>({
  builderMutationFn: loadTest
});