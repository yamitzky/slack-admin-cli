import type { WebClient } from "@slack/web-api";

interface Options {
  triggerTypeIds: string[];
}

export async function executeWorkflowsTriggersTypesPermissionsLookup(
  client: WebClient,
  opts: Options,
) {
  return await client.apiCall("admin.workflows.triggers.types.permissions.lookup", {
    trigger_type_ids: opts.triggerTypeIds,
  });
}
