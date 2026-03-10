import { buildUseVueQuery } from "../../../vue-query.js";
import { QueryConfigRequest, QueryConfigResponse } from "./query.js";
import { getConfig } from "./query.rpc.func.js";
/**
 * Config returns the current app config.
 * @name useGetConfig
 * @package cosmos.app.v1alpha1
 * @see proto service: cosmos.app.v1alpha1.Config
 * @deprecated
 */
export const useGetConfig = buildUseVueQuery<QueryConfigRequest, QueryConfigResponse>({
  builderQueryFn: getConfig,
  queryKeyPrefix: "ConfigQuery"
});