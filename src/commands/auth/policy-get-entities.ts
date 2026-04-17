import type { WebClient } from "@slack/web-api";

interface Options {
  policyName: "email_password";
  entityType?: "USER";
  cursor?: string;
  limit?: number;
}

export async function executeAuthPolicyGetEntities(
  client: WebClient,
  opts: Options,
) {
  return await client.admin.auth.policy.getEntities({
    policy_name: opts.policyName,
    ...(opts.entityType !== undefined ? { entity_type: opts.entityType } : {}),
    ...(opts.cursor !== undefined ? { cursor: opts.cursor } : {}),
    ...(opts.limit !== undefined ? { limit: opts.limit } : {}),
  });
}
