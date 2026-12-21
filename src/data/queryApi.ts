/**
 * Facts about the MCP server and the REST API. Used by /mcp, /mcp.md, the
 * homepage block, /pricing, /docs and llms.txt.
 *
 * Every value here mirrors the server (github.com/aptabase/aptabase). The
 * comment on each block names the file it comes from: change the server
 * first, then this file, never the other way round.
 */
import { tiers, formatEvents } from "./pricing";
import { product } from "./product";

/** src/Features/QueryApi/QueryApiTiers.cs — QueryApiTier and FromPlan. */
export interface ApiTier {
  /** Which plans get this tier, in the words of the pricing table. */
  plan: string;
  /** Requests per month, shared by all the apps of one owner. */
  monthlyRequests: number | null;
  /** Longest period one query may cover, in days. */
  maxWindowDays: number | null;
  /** Credentials for scripts, per app. */
  credentialsPerApp: number;
}

const paid = tiers.filter((t) => t.price > 0);
const firstPaid = paid[0].events;
const starterMax = 2_000_000;
const growthMax = 20_000_000;

export const apiTiers: ApiTier[] = [
  {
    plan: "Free",
    monthlyRequests: 1_000,
    maxWindowDays: 30,
    credentialsPerApp: 1,
  },
  {
    plan: `${formatEvents(firstPaid)} to ${formatEvents(starterMax)} events`,
    monthlyRequests: 5_000,
    maxWindowDays: 90,
    credentialsPerApp: 3,
  },
  {
    plan: `Above ${formatEvents(starterMax)}, up to ${formatEvents(growthMax)} events`,
    monthlyRequests: 10_000,
    maxWindowDays: 365,
    credentialsPerApp: 10,
  },
  {
    plan: `Above ${formatEvents(growthMax)} events`,
    monthlyRequests: 50_000,
    maxWindowDays: null,
    credentialsPerApp: 10,
  },
];

export const formatRequests = (n: number | null) =>
  n === null ? "Unlimited" : formatEvents(n);
export const formatWindow = (days: number | null) =>
  days === null ? "No limit" : `${days} days`;

/**
 * QueryApiGate.cs (RequestsPerMinute), QueryApiSlots.cs (PerGrant, MaxWait),
 * QueryApiService.cs (CacheLifetime; a cached answer is not counted; a request
 * that fails at the analytics backend is refunded), OAuthTokens.cs
 * (AccessTokenLifetimeSeconds).
 */
export const apiLimits = {
  requestsPerMinute: 120,
  concurrentPerConnection: 2,
  waitSeconds: 5,
  cacheMinutes: 5,
  tokenLifetimeMinutes: 60,
};

/** OAuthClients.cs (OAuthScopes) and webapp/features/oauth/scopes.tsx. */
export const permissions = [
  {
    scope: "stats:read",
    title: "Read aggregated statistics",
    description:
      "Metrics, charts and breakdowns, including the values of event properties, the list of your apps and their API usage.",
  },
  {
    scope: "sessions:read",
    title: "Read individual sessions and events",
    description:
      "Session timelines and the properties of each event. A separate checkbox, so you can leave it off.",
  },
];

/** McpTools.cs — names, descriptions and the permission each tool needs. */
export const tools = [
  {
    name: "list_apps",
    scope: "stats:read",
    description: "The apps this connection can read.",
  },
  {
    name: "get_metrics",
    scope: "stats:read",
    description:
      "Totals for a period: daily users, sessions, events and median session duration.",
  },
  {
    name: "get_timeseries",
    scope: "stats:read",
    description: "Users, sessions and events per hour, day or month.",
  },
  {
    name: "get_breakdown",
    scope: "stats:read",
    description:
      "Top events, countries, regions, operating systems, OS versions, devices, app versions or build numbers.",
  },
  {
    name: "get_event_props",
    scope: "stats:read",
    description: "The custom properties of one event and their values.",
  },
  {
    name: "get_usage",
    scope: "stats:read",
    description:
      "Events ingested per month, and what is left of the API allowance.",
  },
  {
    name: "list_sessions",
    scope: "sessions:read",
    description: "Sessions of the last hour, or past sessions in a period.",
  },
  {
    name: "get_session",
    scope: "sessions:read",
    description: "One session with the timeline of its events.",
  },
];

/** QueryApiV1Controller.cs — every route is a GET. */
export const restEndpoints = [
  "/api/v1/apps",
  "/api/v1/apps/{appId}/metrics",
  "/api/v1/apps/{appId}/timeseries",
  "/api/v1/apps/{appId}/breakdown",
  "/api/v1/apps/{appId}/event-props",
  "/api/v1/apps/{appId}/sessions",
  "/api/v1/apps/{appId}/sessions/{sessionId}",
  "/api/v1/apps/{appId}/usage",
];

export const mcpUrl = (dashboard: string) => `${dashboard}/mcp`;
export const openApiUrl = (dashboard: string) =>
  `${dashboard}/api/v1/openapi.json`;

/** webapp/features/apps/ApiAccess.tsx — AgentSetup. */
export const clientSetup = (url: string) => [
  {
    name: "Claude Code",
    text: "Run in a terminal:",
    code: `claude mcp add --transport http aptabase ${url}`,
  },
  {
    name: "Claude desktop and web apps",
    text: "Settings, Connectors, Add custom connector, then paste the MCP server URL.",
  },
  {
    name: "ChatGPT",
    text: "Plugins, the plus button, Add custom MCP server, then paste the MCP server URL and choose OAuth.",
  },
  {
    name: "Cursor",
    text: "Add the MCP server URL to mcp.json, with CLIENT_ID set to cursor under auth.",
  },
];

/** Questions the tools above can answer. Each names the tool that answers it. */
export const examplePrompts = [
  // get_timeseries
  "How many sessions and events did my app have each day this week?",
  // get_breakdown, dimension app_version
  "Which app versions are people running in the last 7 days?",
  // get_breakdown, dimension event
  "What are the ten most frequent events this month?",
  // get_breakdown, dimension country
  "Which countries do most sessions come from?",
  // get_event_props
  "For the event export_finished, which values of the format property are most common?",
  // get_metrics with the os filter
  "Compare sessions on iOS and Android over the last 30 days.",
];

/**
 * What keeps access narrow. Sources, in order: McpTools.cs (ReadOnly = true)
 * and QueryApiV1Controller.cs (GET only), QueryApiService.cs (fixed queries,
 * AllowedPipes); webapp/features/oauth/ConsentPage.tsx (selected apps or all
 * apps); scopes.tsx (two checkboxes); QueryApiAccess.cs (access is read from
 * the database, not from the token); ConnectedAppsPage.tsx (Revoke);
 * QueryApiGate.cs (bearer token only, no cookie); src/data/product.ts.
 */
export const safeguards = [
  {
    title: "Read-only",
    description:
      "Every tool and every endpoint only reads. Queries have a fixed shape: there is no way to send SQL, and nothing can change or delete your data.",
  },
  {
    title: "You pick the apps",
    description:
      "When an assistant asks for access you choose the apps it may read, one by one or all of them. It cannot see the others.",
  },
  {
    title: "Two levels of permission",
    description:
      "Aggregated statistics and individual sessions are separate checkboxes. Leave the second one off and the assistant gets totals, charts and breakdowns, never a single session.",
  },
  {
    title: "It follows your own access",
    description:
      "A connection reads an app only while you can. If an app is deleted or no longer shared with you, the assistant loses it too.",
  },
  {
    title: "No key to paste, revoke any time",
    description:
      "You sign in to Aptabase in your browser, so no password or API key goes into the assistant. Every connection is listed under API access in your account menu, with a Revoke button.",
  },
  {
    title: "Nothing personal to hand over",
    description:
      "Aptabase stores no device identifiers, IP addresses, names or emails, so none of that can reach an assistant either.",
  },
];

/** Not a code fact: where answers are produced. Aptabase calls no AI model. */
export const assistantNote =
  "Aptabase does not run an AI model. The assistant you connect receives the results of the queries it makes and writes the answer, under the terms of its own provider.";

/** webapp/features/apps/ServiceClients.tsx. */
export const restApi = {
  summary:
    "For scripts, CI and custom dashboards that read an app's data without a person signing in.",
  steps: [
    "The owner of an app creates credentials (an ID and a secret) under the app's settings, API access, Scripts & services, and chooses the same two permissions.",
    "Credentials belong to one app. The secret is shown once and can be rotated or revoked.",
    `Exchange them for a token that is valid for ${apiLimits.tokenLifetimeMinutes} minutes, then call the API with it.`,
  ],
  tokenRequest: (dashboard: string) =>
    [
      `curl -X POST ${dashboard}/oauth/token \\`,
      "  -d grant_type=client_credentials \\",
      "  -d client_id=YOUR_CLIENT_ID \\",
      "  -d client_secret=YOUR_CLIENT_SECRET",
    ].join("\n"),
  apiRequest: (dashboard: string) =>
    [
      `curl "${dashboard}/api/v1/apps/YOUR_APP_ID/metrics?period=7d" \\`,
      '  -H "Authorization: Bearer ACCESS_TOKEN"',
    ].join("\n"),
};

/** QueryApiService.cs (Run), QueryApiMetering.cs, ConnectedAppsPage.tsx. */
export const allowanceNotes = [
  "A tool call from an assistant and a REST request count the same: one request.",
  "Requests count towards the allowance of the app's owner, shared by all the apps they own. It resets on the first of each month (UTC).",
  `An answer served from the ${apiLimits.cacheMinutes}-minute cache is not counted, and neither is a request that was refused or failed.`,
  `Each connection can make ${apiLimits.requestsPerMinute} requests a minute and run ${apiLimits.concurrentPerConnection} queries at the same time.`,
];

/** EnvSettings.cs (QUERY_API_ENABLED) and QueryApiTiers.cs (Unlimited). */
export const selfHostingNote =
  "Self-hosting? Both are part of the open-source server. Set QUERY_API_ENABLED=true to turn them on; there is no monthly allowance and no limit on the period.";

export const mcpPage = {
  path: "/mcp",
  title: "MCP server and REST API",
  headline: "Ask your AI assistant about your app's analytics",
  description: `Connect Claude, ChatGPT, Cursor or another MCP client to ${product.name}, or read the same data over a REST API. Read-only, limited to the apps you choose, on every plan.`,
};
