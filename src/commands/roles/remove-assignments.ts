import type { WebClient } from "@slack/web-api";

interface Options {
  entityIds: [string, ...string[]];
  roleId: string;
  userIds: [string, ...string[]];
}

export async function executeRolesRemoveAssignments(client: WebClient, opts: Options) {
  await client.admin.roles.removeAssignments({
    entity_ids: opts.entityIds,
    role_id: opts.roleId,
    user_ids: opts.userIds,
  });
}
