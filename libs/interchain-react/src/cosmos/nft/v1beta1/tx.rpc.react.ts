import { buildUseMutation } from "../../../react-query.js";
import { MsgSend } from "./tx.js";
import { send } from "./tx.rpc.func.js";
/**
 * Send defines a method to send a nft from one account to another account.
 * @name useSend
 * @package cosmos.nft.v1beta1
 * @see proto service: cosmos.nft.v1beta1.Send
 */
export const useSend = buildUseMutation<MsgSend, Error>({
  builderMutationFn: send
});