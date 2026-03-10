import { buildUseQuery } from "../../../react-query.js";
import { QueryParamsRequest, QueryParamsResponse } from "./query.js";
import { getParams } from "./query.rpc.func.js";
/**
 * Params queries the parameters of x/consensus module.
 * @name useGetParams
 * @package cosmos.consensus.v1
 * @see proto service: cosmos.consensus.v1.Params
 */
export const useGetParams = buildUseQuery<QueryParamsRequest, QueryParamsResponse>({
  builderQueryFn: getParams,
  queryKeyPrefix: "ParamsQuery"
});