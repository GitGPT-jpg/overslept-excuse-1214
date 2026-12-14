// One-line excuse for oversleeping, written to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OPENER = 'My five alarms unionized overnight,';
const PUNCH = 'voted to snooze, and are now demanding weekends off.';
const MAX_CHARS = 120;

function validate(line: string): string {
  const text = line.trim();
  if (text.length === 0) throw new Error('excuse is empty');
  if (text.length > MAX_CHARS) throw new Error(`excuse is ${text.length} chars, cap is ${MAX_CHARS}`);
  if (text.includes('\n')) throw new Error('excuse must be one line');
  return text;
}

const line = validate(`${OPENER} ${PUNCH}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
