import type { WebClient } from "@slack/web-api";

interface Options {
  objectId: string;
  salesforceOrgId: string;
  isPrivate?: boolean;
  invitees?: string[];
  name?: string;
  teamId?: string;
}

export async function executeConversationsCreateForObjects(
  client: WebClient,
  opts: Options,
) {
  const params: Record<string, unknown> = {
    object_id: opts.objectId,
    salesforce_org_id: opts.salesforceOrgId,
  };
  if (opts.isPrivate !== undefined) params.is_private = opts.isPrivate;
  if (opts.invitees !== undefined) params.invitees = opts.invitees;
  if (opts.name !== undefined) params.name = opts.name;
  if (opts.teamId !== undefined) params.team_id = opts.teamId;
  return await client.apiCall("admin.conversations.createForObjects", params);
}
