import { buildUseVueMutation } from "../../../vue-query.js";
import { MsgSubmitEvidence } from "./tx.js";
import { submitEvidence } from "./tx.rpc.func.js";
/**
 * SubmitEvidence submits an arbitrary Evidence of misbehavior such as equivocation or
 * counterfactual signing.
 * @name useSubmitEvidence
 * @package cosmos.evidence.v1beta1
 * @see proto service: cosmos.evidence.v1beta1.SubmitEvidence
 */
export const useSubmitEvidence = buildUseVueMutation<MsgSubmitEvidence, Error>({
  builderMutationFn: submitEvidence
});