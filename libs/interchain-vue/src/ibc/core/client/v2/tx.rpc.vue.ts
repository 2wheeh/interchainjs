import { buildUseVueMutation } from "../../../../vue-query.js";
import { MsgRegisterCounterparty, MsgUpdateClientConfig } from "./tx.js";
import { registerCounterparty, updateClientConfig } from "./tx.rpc.func.js";
/**
 * RegisterCounterparty defines a rpc handler method for MsgRegisterCounterparty.
 * @name useRegisterCounterparty
 * @package ibc.core.client.v2
 * @see proto service: ibc.core.client.v2.RegisterCounterparty
 */
export const useRegisterCounterparty = buildUseVueMutation<MsgRegisterCounterparty, Error>({
  builderMutationFn: registerCounterparty
});
/**
 * UpdateClientConfig defines a rpc handler method for MsgUpdateClientConfig.
 * @name useUpdateClientConfig
 * @package ibc.core.client.v2
 * @see proto service: ibc.core.client.v2.UpdateClientConfig
 */
export const useUpdateClientConfig = buildUseVueMutation<MsgUpdateClientConfig, Error>({
  builderMutationFn: updateClientConfig
});