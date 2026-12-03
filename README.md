# LATAM Market & KYB Intelligence MCP Server

Real-time Latin America FX rates and official KYB / Credit Risk verification for AI agents.

## Available Tools & Pricing (USDC on Base)

| Tool | Endpoint | Price | Description |
| :--- | :--- | :--- | :--- |
| `get_argentina_fx_rates` | GET /fx | $0.004 | Live Argentina USD/ARS rates |
| `get_latam_regional_fx_rates` | GET /fx/latam | $0.006 | Live LATAM USD FX rates |
| `check_argentina_credit_risk` | GET /risk/ar/:cuit | $0.080 | Official BCRA KYB risk report |
| `check_brazil_company_kyb` | GET /kyb/br/:cnpj | $0.060 | Brazil Receita Federal CNPJ verification |
| `validate_mexico_rfc_kyb` | GET /kyb/mx/:rfc | $0.030 | Mexico SAT RFC verification |