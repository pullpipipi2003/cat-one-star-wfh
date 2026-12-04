import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "One-star home office. This desk traps my lap for hours, yet I'm the villain when one keyboard nap ends the video call."
);
