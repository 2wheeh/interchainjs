import { buildTx } from "../../../helper-func-types.js";
import { MsgUpdateParams } from "./tx.js";
/**
 * @name updateParams
 * @package injective.txfees.v1beta1
 * @see proto service: injective.txfees.v1beta1.UpdateParams
 */
export const updateParams = buildTx<MsgUpdateParams>({
  msg: MsgUpdateParams
});