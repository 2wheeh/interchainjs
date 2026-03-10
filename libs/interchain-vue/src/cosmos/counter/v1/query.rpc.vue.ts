import { buildUseVueQuery } from "../../../vue-query.js";
import { QueryGetCountRequest, QueryGetCountResponse } from "./query.js";
import { getGetCount } from "./query.rpc.func.js";
/**
 * GetCount queries the parameters of x/Counter module.
 * @name useGetGetCount
 * @package cosmos.counter.v1
 * @see proto service: cosmos.counter.v1.GetCount
 */
export const useGetGetCount = buildUseVueQuery<QueryGetCountRequest, QueryGetCountResponse>({
  builderQueryFn: getGetCount,
  queryKeyPrefix: "GetCountQuery"
});