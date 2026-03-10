import { buildUseVueQuery } from "../../../vue-query.js";
import { FileDescriptorsRequest, FileDescriptorsResponse } from "./reflection.js";
import { getFileDescriptors } from "./reflection.rpc.func.js";
/**
 * FileDescriptors queries all the file descriptors in the app in order
 * to enable easier generation of dynamic clients.
 * @name useGetFileDescriptors
 * @package cosmos.reflection.v1
 * @see proto service: cosmos.reflection.v1.FileDescriptors
 */
export const useGetFileDescriptors = buildUseVueQuery<FileDescriptorsRequest, FileDescriptorsResponse>({
  builderQueryFn: getFileDescriptors,
  queryKeyPrefix: "FileDescriptorsQuery"
});