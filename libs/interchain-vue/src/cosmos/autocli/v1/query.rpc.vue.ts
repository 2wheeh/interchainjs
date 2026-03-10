import { buildUseVueQuery } from "../../../vue-query.js";
import { AppOptionsRequest, AppOptionsResponse } from "./query.js";
import { getAppOptions } from "./query.rpc.func.js";
/**
 * AppOptions returns the autocli options for all of the modules in an app.
 * @name useGetAppOptions
 * @package cosmos.autocli.v1
 * @see proto service: cosmos.autocli.v1.AppOptions
 */
export const useGetAppOptions = buildUseVueQuery<AppOptionsRequest, AppOptionsResponse>({
  builderQueryFn: getAppOptions,
  queryKeyPrefix: "AppOptionsQuery"
});