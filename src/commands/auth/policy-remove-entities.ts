import type { WebClient } from "@slack/web-api";

interface Options {
  entityIds: string[];
  entityType: "USER";
  policyName: "email_password";
}

export async function executeAuthPolicyRemoveEntities(
  client: WebClient,
  opts: Options,
) {
  await client.admin.auth.policy.removeEntities({
    entity_ids: opts.entityIds,
    entity_type: opts.entityType,
    policy_name: opts.policyName,
  });
}
