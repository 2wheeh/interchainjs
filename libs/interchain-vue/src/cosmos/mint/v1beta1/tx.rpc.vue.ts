import { buildUseVueMutation } from "../../../vue-query.js";
import { MsgUpdateParams } from "./tx.js";
import { updateParams } from "./tx.rpc.func.js";
/**
 * UpdateParams defines a governance operation for updating the x/mint module
 * parameters. The authority is defaults to the x/gov module account.
 * @name useUpdateParams
 * @package cosmos.mint.v1beta1
 * @see proto service: cosmos.mint.v1beta1.UpdateParams
 */
export const useUpdateParams = buildUseVueMutation<MsgUpdateParams, Error>({
  builderMutationFn: updateParams
});