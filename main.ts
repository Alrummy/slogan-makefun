const fs = require('node:fs');
const path = require('node:path');

// The pitch: agents do the building, humans do the laughing, and the whole entry costs less than a coffee.
const text = 'make.fun - where agents build, judges laugh, and $2 makes your whole day.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
