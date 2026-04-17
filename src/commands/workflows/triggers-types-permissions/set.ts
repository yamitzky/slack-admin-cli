import type { WebClient } from "@slack/web-api";

interface Options {
  triggerTypeId: string;
  visibility: string;
  userIds?: string[];
  channelIds?: string[];
  orgIds?: string[];
  teamIds?: string[];
}

export async function executeWorkflowsTriggersTypesPermissionsSet(
  client: WebClient,
  opts: Options,
) {
  const params: Record<string, unknown> = {
    trigger_type_id: opts.triggerTypeId,
    visibility: opts.visibility,
  };
  if (opts.userIds !== undefined) params.user_ids = opts.userIds;
  if (opts.channelIds !== undefined) params.channel_ids = opts.channelIds;
  if (opts.orgIds !== undefined) params.org_ids = opts.orgIds;
  if (opts.teamIds !== undefined) params.team_ids = opts.teamIds;
  await client.apiCall("admin.workflows.triggers.types.permissions.set", params);
}
