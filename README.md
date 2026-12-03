# LATAM Market & KYB Intelligence MCP Server

Real-time Latin America FX rates (Argentina, Brazil, Mexico, Chile) and official KYB / Credit Risk verification for Argentina (BCRA), Brazil (Receita Federal), and Mexico (SAT), powered by x402 v2 micropayments on Base Mainnet (`eip155:8453`).

- **Facilitator:** Coinbase CDP
- **Base API:** `https://latam-api.llambifrancisco.workers.dev`
- **npm Package:** `latam-market-mcp` (`v1.2.0`)

## Available Tools & Pricing (USDC on Base)

| Tool | Endpoint | Price | Description |
| :--- | :--- | :--- | :--- |
| `get_argentina_fx_rates` | `GET /fx` | **`$0.004`** | Live Argentina USD/ARS rates (Official, Blue, MEP, CCL, Crypto USDC) & spreads |
| `get_latam_regional_fx_rates` | `GET /fx/latam` | **`$0.006`** | Live LATAM USD FX rates (Brazil BRL, Mexico MXN, Chile CLP, Argentina ARS) |
| `validate_mexico_rfc_kyb` | `GET /kyb/mx/:rfc` | **`$0.030`** | Mexico SAT RFC tax ID validation & entity classification |
| `check_brazil_company_kyb` | `GET /kyb/br/:cnpj` | **`$0.060`** | Brazil Receita Federal company KYB verification (CNPJ) |
| `check_argentina_credit_risk` | `GET /risk/ar/:cuit` | **`$0.080`** | Official BCRA Central de Deudores & bounced checks risk report |

## Quick Setup (Claude Desktop / Cursor)

```json
{
  "mcpServers": {
    "latam-market": {
      "command": "npx",
      "args": [
        "-y",
        "latam-market-mcp"
      ],
      "env": {
        "EVM_PRIVATE_KEY": "0xYOUR_BASE_WALLET_PRIVATE_KEY"
      }
    }
  }
}
```