import { buildUseVueMutation } from "../../../vue-query.js";
import { MsgBid, MsgUpdateParams } from "./tx.js";
import { bid, updateParams } from "./tx.rpc.func.js";
/**
 * Bid defines a method for placing a bid for an auction
 * @name useBid
 * @package injective.auction.v1beta1
 * @see proto service: injective.auction.v1beta1.Bid
 */
export const useBid = buildUseVueMutation<MsgBid, Error>({
  builderMutationFn: bid
});
/**
 * @name useUpdateParams
 * @package injective.auction.v1beta1
 * @see proto service: injective.auction.v1beta1.UpdateParams
 */
export const useUpdateParams = buildUseVueMutation<MsgUpdateParams, Error>({
  builderMutationFn: updateParams
});