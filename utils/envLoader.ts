import * as fs from 'fs';
import * as path from 'path';

function loadConfig(): Record<string, string> {
  const filePath = path.resolve(__dirname, '../env/config.properties');
  const lines = fs.readFileSync(filePath, 'utf-8').split('\n');
  const cfg: Record<string, string> = {};
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key) cfg[key.trim()] = rest.join('=').trim();
  }
  return cfg;
}

export const config = loadConfig();
