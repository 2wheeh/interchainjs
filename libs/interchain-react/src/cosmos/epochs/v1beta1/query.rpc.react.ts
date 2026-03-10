import { buildUseQuery } from "../../../react-query.js";
import { QueryEpochInfosRequest, QueryEpochInfosResponse, QueryCurrentEpochRequest, QueryCurrentEpochResponse } from "./query.js";
import { getEpochInfos, getCurrentEpoch } from "./query.rpc.func.js";
/**
 * EpochInfos provide running epochInfos
 * @name useGetEpochInfos
 * @package cosmos.epochs.v1beta1
 * @see proto service: cosmos.epochs.v1beta1.EpochInfos
 */
export const useGetEpochInfos = buildUseQuery<QueryEpochInfosRequest, QueryEpochInfosResponse>({
  builderQueryFn: getEpochInfos,
  queryKeyPrefix: "EpochInfosQuery"
});
/**
 * CurrentEpoch provide current epoch of specified identifier
 * @name useGetCurrentEpoch
 * @package cosmos.epochs.v1beta1
 * @see proto service: cosmos.epochs.v1beta1.CurrentEpoch
 */
export const useGetCurrentEpoch = buildUseQuery<QueryCurrentEpochRequest, QueryCurrentEpochResponse>({
  builderQueryFn: getCurrentEpoch,
  queryKeyPrefix: "CurrentEpochQuery"
});