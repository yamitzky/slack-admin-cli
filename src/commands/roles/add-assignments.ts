import type { WebClient } from "@slack/web-api";

interface Options {
  entityIds: [string, ...string[]];
  roleId: string;
  userIds: [string, ...string[]];
}

export async function executeRolesAddAssignments(client: WebClient, opts: Options) {
  return await client.admin.roles.addAssignments({
    entity_ids: opts.entityIds,
    role_id: opts.roleId,
    user_ids: opts.userIds,
  });
}
