import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const programDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

await mkdir(outputDir, { recursive: true });
await copyFile(resolve(programDir, 'entry.png'), resolve(outputDir, 'entry.png'));
