import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rawUrl = (process.env.API_BASE_URL || '').trim().replace(/\/+$/, '');
const targetPath = resolve(process.cwd(), 'src/environments/environment.prod.ts');

const content = `export const environment = {
  production: true,
  apiBaseUrl: '${rawUrl}'
};
`;

writeFileSync(targetPath, content, 'utf8');
console.log(
  rawUrl
    ? `[set-env] Configured production apiBaseUrl -> ${rawUrl}`
    : '[set-env] API_BASE_URL not set; production app will use bundled fallback data until configured.'
);
