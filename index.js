#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { wrapFetchWithPayment } from 'x402-fetch';
import { privateKeyToAccount } from 'viem/accounts';

const API_URL = 'https://' + 'latam-api.llambifrancisco' + '.workers.dev/fx';

const server = new McpServer({
  name: 'latam-market-mcp',
  version: '1.0.0',
});

server.tool(
  'get_argentina_fx_rates',
  'Get real-time Argentina USD/ARS exchange rates (Official, Blue, MEP, CCL, Crypto USDC) and percentage spreads. Costs $0.004 USDC on Base via x402.',
  {},
  async () => {
    const pk = (process.env.EVM_PRIVATE_KEY || '').trim();
    if (!pk || !pk.startsWith('0x')) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              error: 'Missing EVM_PRIVATE_KEY environment variable with USDC on Base',
              endpoint: API_URL,
              price: '$0.004 USDC',
              network: 'base'
            }, null, 2)
          }
        ],
        isError: true
      };
    }

    try {
      const account = privateKeyToAccount(pk);
      const paidFetch = wrapFetchWithPayment(fetch, account);
      const res = await paidFetch(API_URL);
      const data = await res.json();

      return {
        content: [{ type: 'text', text: JSON.stringify(data, null, 2) }]
      };
    } catch (err) {
      return {
        content: [{ type: 'text', text: `Error fetching LATAM FX rates: ${err.message}` }],
        isError: true
      };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
