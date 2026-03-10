import { buildUseVueMutation } from "../../../vue-query.js";
import { MsgUpdateParams } from "./tx.js";
import { updateParams } from "./tx.rpc.func.js";
/**
 * UpdateParams defines a governance operation for updating the x/consensus module parameters.
 * The authority is defined in the keeper.
 * @name useUpdateParams
 * @package cosmos.consensus.v1
 * @see proto service: cosmos.consensus.v1.UpdateParams
 */
export const useUpdateParams = buildUseVueMutation<MsgUpdateParams, Error>({
  builderMutationFn: updateParams
});