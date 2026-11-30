// Entry script for the Monday Excuse Line competition – writes the winning line
import fs from 'node:fs';
import path from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = path.join(outDir, 'entry.txt');
// Write the locked winner line without a trailing newline
fs.writeFileSync(filePath, "Monday's traffic spike maxed my rate-limit, so I'm forced to drop all work.");
