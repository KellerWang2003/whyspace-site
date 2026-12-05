// The address AI tools connect to, and the links that add it to a tool in one step.
export const CONNECTOR_URL = "https://mcp.whyspace.app"

const encoded = encodeURIComponent(CONNECTOR_URL)

/** Opens Claude's Add custom connector dialog with Whyspace filled in (Claude's connector docs). */
export const ADD_TO_CLAUDE = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Whyspace&connectorUrl=${encoded}`

/** Opens Grok Build's desktop app with Whyspace filled in, the same link as the app's (lib/tools.ts). */
export const ADD_TO_GROK_BUILD = `https://cursor.com/en-US/install-mcp?name=Whyspace&config=${encodeURIComponent(
  Buffer.from(JSON.stringify({ url: CONNECTOR_URL })).toString("base64")
)}`

/** Opens VS Code with Whyspace filled in, through vscode.dev so it works from any browser (VS Code's MCP guide). */
export const ADD_TO_VS_CODE = `https://vscode.dev/redirect?url=${encodeURIComponent(
  `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: "Whyspace", type: "http", url: CONNECTOR_URL }))}`
)}`

/** The line people paste into their AI tool's instructions, the same as the app's (components/app/standing-instructions.tsx). */
export const STANDING_LINE =
  "My team keeps its decisions and docs in Whyspace. Check it before you advise on my projects or work on our docs, and log what I decide as we go."
