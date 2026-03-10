import { buildUseVueMutation } from "../../../vue-query.js";
import { MsgUpdateParams } from "./tx.js";
import { updateParams } from "./tx.rpc.func.js";
/**
 * @name useUpdateParams
 * @package injective.txfees.v1beta1
 * @see proto service: injective.txfees.v1beta1.UpdateParams
 */
export const useUpdateParams = buildUseVueMutation<MsgUpdateParams, Error>({
  builderMutationFn: updateParams
});