# LATAM Market & Argentina FX Intelligence MCP Server

Real-time Argentine Peso (ARS) exchange rates (**Official, Blue, MEP, CCL, Crypto USDC**) and calculated percentage spreads for autonomous AI agents (Claude, Cursor, Windsurf, LangChain), powered by **x402 micropayments** on **Base Mainnet**.

- **Price:** `$0.004 USDC` per request (Base Mainnet)
- **Facilitator:** Coinbase CDP
- **Direct x402 Endpoint:** `https://latam-api.llambifrancisco.workers.dev/fx`
- **npm Package:** `latam-market-mcp`

## Quick Setup (Claude Desktop / Cursor)

Add this to your `claude_desktop_config.json` or MCP settings:

```json
{
  "mcpServers": {
    "latam-market": {
      "command": "npx",
      "args": ["-y", "latam-market-mcp"],
      "env": {
        "EVM_PRIVATE_KEY": "0xYOUR_BASE_WALLET_PRIVATE_KEY"
      }
    }
  }
}
```

## Tools
- `get_argentina_fx_rates`: Fetches live buy/sell rates for Official, Blue, MEP, CCL, and Crypto USDC in ARS plus percentage spreads vs. Official rate.
