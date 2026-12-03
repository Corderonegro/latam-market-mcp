#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { wrapFetchWithPayment, x402Client } from '@x402/fetch';
import { ExactEvmScheme } from '@x402/evm/exact/client';
import { privateKeyToAccount } from 'viem/accounts';
import { z } from 'zod';

const BASE_API = 'https://' + 'latam-api.llambifrancisco' + '.workers.dev';

const server = new McpServer({
  name: 'latam-market-mcp',
  version: '1.1.0',
});

async function callPaidEndpoint(url) {
  const pk = (process.env.EVM_PRIVATE_KEY || '').trim();
  if (!pk || !pk.startsWith('0x')) {
    return {
      content: [{ type: 'text', text: JSON.stringify({ error: 'Missing EVM_PRIVATE_KEY with USDC on Base (eip155:8453)', endpoint: url }, null, 2) }],
      isError: true
    };
  }
  try {
    const account = privateKeyToAccount(pk);
    const client = new x402Client().register('eip155:8453', new ExactEvmScheme(account));
    const paidFetch = wrapFetchWithPayment(fetch, client);
    const res = await paidFetch(url);
    const data = await res.json();
    return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
  } catch (err) {
    return { content: [{ type: 'text', text: `Error calling ${url}: ${err.message}` }], isError: true };
  }
}

server.tool(
  'get_argentina_fx_rates',
  'Get real-time Argentina USD/ARS exchange rates (Official, Blue, MEP, CCL, Crypto USDC) and percentage spreads. Costs $0.004 USDC on Base via x402 v2.',
  {},
  async () => callPaidEndpoint(`${BASE_API}/fx`)
);

server.tool(
  'get_latam_regional_fx_rates',
  'Get real-time LATAM regional USD exchange rates for Brazil (BRL), Mexico (MXN), Chile (CLP), and Argentina (ARS). Costs $0.006 USDC on Base via x402 v2.',
  {},
  async () => callPaidEndpoint(`${BASE_API}/fx/latam`)
);

server.tool(
  'check_argentina_credit_risk',
  'Run an official KYB & Credit Risk report for any Argentine company or individual (CUIT/CUIL) using Central Bank (BCRA) debt and bounced checks databases. Costs $0.08 USDC on Base via x402 v2.',
  { cuit: z.string().describe('11-digit Argentine CUIT or CUIL number (e.g. 30500010912)') },
  async ({ cuit }) => callPaidEndpoint(`${BASE_API}/risk/ar/${cuit.replace(/\D/g, '')}`)
);

const transport = new StdioServerTransport();
await server.connect(transport);
