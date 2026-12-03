# LATAM Market & Credit Risk Intelligence MCP Server

Real-time Latin America FX rates (Argentina, Brazil, Mexico, Chile) and official Argentine Central Bank (BCRA) KYB & Credit Risk reports for AI agents, powered by x402 v2 micropayments on Base Mainnet (`eip155:8453`).

- **Facilitator:** Coinbase CDP
- **Base API:** `https://workers.dev`
- **npm Package:** `latam-market-mcp` (`v1.1.0`)

## Available Tools & Pricing (USDC on Base)

| Tool | Endpoint | Price | Description |
| :--- | :--- | :--- | :--- |
| `get_argentina_fx_rates` | `GET /fx` | **`$0.004`** | Live Argentina USD/ARS rates & spreads |
| `get_latam_regional_fx_rates` | `GET /fx/latam` | **`$0.006`** | Live LATAM USD FX rates (BRL, MXN, CLP, ARS) |
| `check_argentina_credit_risk` | `GET /risk/ar/:cuit` | **`$0.080`** | Official BCRA Central de Deudores KYB risk report |

## Quick Setup (Claude Desktop / Cursor)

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
