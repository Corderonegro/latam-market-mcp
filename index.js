#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { wrapFetchWithPayment, x402Client } from '@x402/fetch';
import { ExactEvmScheme } from '@x402/evm/exact/client';
import { privateKeyToAccount } from 'viem/accounts';
import { z } from 'zod';

const BASE_API = 'https://' + 'latam-api.llambifrancisco' + '.workers.dev';
const server = new McpServer({ name: 'latam-market-mcp', version: '1.2.0' });

async function callPaid(url) {
  const pk = (process.env.EVM_PRIVATE_KEY || '').trim();
  if (!pk || !pk.startsWith('0x')) {
    return { content: [{ type: 'text', text: JSON.stringify({ error: 'Missing EVM_PRIVATE_KEY with USDC on Base (eip155:8453)', endpoint: url }) }], isError: true };
  }
  try {
    const client = new x402Client().register('eip155:8453', new ExactEvmScheme(privateKeyToAccount(pk)));
    const res = await wrapFetchWithPayment(fetch, client)(url);
    return { content: [{ type: 'text', text: JSON.stringify(await res.json(), null, 2) }] };
  } catch (err) {
    return { content: [{ type: 'text', text: `Error calling ${url}: ${err.message}` }], isError: true };
  }
}

server.tool('get_argentina_fx_rates', 'Argentina USD/ARS FX rates (Official, Blue, MEP, CCL, Crypto USDC) and spreads. Costs $0.004 USDC on Base.', {}, async () => callPaid(`${BASE_API}/fx`));
server.tool('get_latam_regional_fx_rates', 'LATAM regional USD FX rates for Brazil (BRL), Mexico (MXN), Chile (CLP), Argentina (ARS). Costs $0.006 USDC on Base.', {}, async () => callPaid(`${BASE_API}/fx/latam`));
server.tool('check_argentina_credit_risk', 'Argentina KYB & Credit Risk report via Central Bank (BCRA) debt and bounced checks. Costs $0.08 USDC on Base.', { cuit: z.string().describe('11-digit Argentine CUIT/CUIL') }, async ({ cuit }) => callPaid(`${BASE_API}/risk/ar/${cuit.replace(/\D/g, '')}`));
server.tool('check_brazil_company_kyb', 'Brazil company KYB verification via Receita Federal (CNPJ status, corporate name, activity, partners). Costs $0.06 USDC on Base.', { cnpj: z.string().describe('14-digit Brazilian CNPJ') }, async ({ cnpj }) => callPaid(`${BASE_API}/kyb/br/${cnpj.replace(/\D/g, '')}`));
server.tool('validate_mexico_rfc_kyb', 'Mexico SAT RFC tax ID validation, incorporation date extraction, and entity classification. Costs $0.03 USDC on Base.', { rfc: z.string().describe('12 or 13-character Mexican RFC') }, async ({ rfc }) => callPaid(`${BASE_API}/kyb/mx/${encodeURIComponent(rfc.trim())}`));

await server.connect(new StdioServerTransport());
