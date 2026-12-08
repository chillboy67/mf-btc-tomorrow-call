// Entry for make.fun: BTC Tomorrow: Sharpest Price Call Wins.
// One sentence naming the expected price move, the single key catalyst,
// and an exact invalidation level where the call is dead.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "BTC pushes toward $49,500 tomorrow as traders front-run a dovish Fed hold, and the call is dead on a daily close below $45,800, which would reopen the $40,900 weekend crash low.");

// Committed, not hedged: one direction, one catalyst that can move BTC
// inside 24 hours (the Fed decision), and one concrete, checkable
// invalidation level.
