import type { WebClient } from "@slack/web-api";

interface Options {
  channelIds: string[];
  excludeFromSlackAi: boolean;
}

export async function executeConversationsBulkSetExcludeFromSlackAi(
  client: WebClient,
  opts: Options,
) {
  await client.apiCall("admin.conversations.bulkSetExcludeFromSlackAi", {
    channel_ids: opts.channelIds,
    exclude_from_slack_ai: opts.excludeFromSlackAi,
  });
}
