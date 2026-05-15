import { readFileSync } from 'node:fs';
import { createRollupConfig } from '@floriannoever/bc-controladdin-config-ts/rollup';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));
export default createRollupConfig(pkg);
