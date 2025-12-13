#!/usr/bin/env node
/**
 * Inject site-config.json values into src/lib/site-config.ts
 * This must run before the Astro build
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

console.log('🔧 Injecting site configuration...');

try {
  // Read site-config.json
  const configPath = join(rootDir, 'site-config.json');
  const config = JSON.parse(readFileSync(configPath, 'utf8'));

  console.log(`   Domain: ${config.domain}`);
  console.log(`   Site Name: ${config.siteName}`);
  console.log(`   Keyword: ${config.keyword}`);
  console.log(`   Use Subdomains: ${config.useSubdomains ?? 'not set'}`);

  // Read site-config.ts
  const siteConfigTsPath = join(rootDir, 'src', 'lib', 'site-config.ts');
  let siteConfigTs = readFileSync(siteConfigTsPath, 'utf8');

  // Create the new SITE_CONFIG_DATA object with proper TypeScript syntax
  const designStyle = config.designStyle || 'basic';
  const environment = config.environment || 'production';

  const newConfigData = `const SITE_CONFIG_DATA = {
  domain: "${config.domain}",
  siteName: "${config.siteName}",
  keyword: "${config.keyword || config.keywordLabel || 'Free Government Phone'}",
  keywordId: "${config.keywordId || 'free-government-phone'}",
  keywordLabel: "${config.keyword || config.keywordLabel || 'Free Government Phone'}",
  ownerEmail: "${config.ownerEmail || 'admin@example.com'}",
  designStyle: "${designStyle}" as DesignStyle,${config.designDNA ? `\n  designDNA: ${JSON.stringify(config.designDNA, null, 2).replace(/\n/g, '\n  ')},` : ''}${config.useSubdomains !== undefined ? `\n  useSubdomains: ${config.useSubdomains},` : ''}
  environment: "${environment}" as const,
  createdAt: "${config.createdAt || new Date().toISOString()}",
  version: "${config.version || '1.0.0'}"
};`;

  // Replace the SITE_CONFIG_DATA section
  const regex = /const SITE_CONFIG_DATA = \{[\s\S]*?\};/;
  if (!regex.test(siteConfigTs)) {
    throw new Error('Could not find SITE_CONFIG_DATA in site-config.ts');
  }

  siteConfigTs = siteConfigTs.replace(regex, newConfigData);

  // Write back
  writeFileSync(siteConfigTsPath, siteConfigTs);

  console.log('✅ Site configuration injected successfully');
} catch (error) {
  console.error('❌ Error injecting site configuration:', error.message);
  process.exit(1);
}
