import { buildUseMutation } from "../../../react-query.js";
import { MsgUpdateParams } from "./tx.js";
import { updateParams } from "./tx.rpc.func.js";
/**
 * UpdateParams defines a (governance) operation for updating the x/auth module
 * parameters. The authority defaults to the x/gov module account.
 * @name useUpdateParams
 * @package cosmos.auth.v1beta1
 * @see proto service: cosmos.auth.v1beta1.UpdateParams
 */
export const useUpdateParams = buildUseMutation<MsgUpdateParams, Error>({
  builderMutationFn: updateParams
});