import { buildUseMutation } from "../../../../../react-query.js";
import { MsgUpdateParams, MsgModuleQuerySafe } from "./tx.js";
import { updateParams, moduleQuerySafe } from "./tx.rpc.func.js";
/**
 * UpdateParams defines a rpc handler for MsgUpdateParams.
 * @name useUpdateParams
 * @package ibc.applications.interchain_accounts.host.v1
 * @see proto service: ibc.applications.interchain_accounts.host.v1.UpdateParams
 */
export const useUpdateParams = buildUseMutation<MsgUpdateParams, Error>({
  builderMutationFn: updateParams
});
/**
 * ModuleQuerySafe defines a rpc handler for MsgModuleQuerySafe.
 * @name useModuleQuerySafe
 * @package ibc.applications.interchain_accounts.host.v1
 * @see proto service: ibc.applications.interchain_accounts.host.v1.ModuleQuerySafe
 */
export const useModuleQuerySafe = buildUseMutation<MsgModuleQuerySafe, Error>({
  builderMutationFn: moduleQuerySafe
});