import type { WebClient } from "@slack/web-api";

interface Options {
  channel: string;
  recordId: string;
  salesforceOrgId: string;
}

export async function executeConversationsLinkObjects(
  client: WebClient,
  opts: Options,
) {
  await client.apiCall("admin.conversations.linkObjects", {
    channel: opts.channel,
    record_id: opts.recordId,
    salesforce_org_id: opts.salesforceOrgId,
  });
}
