// node build.mjs: puts the code inside ui.html, because the window of a Figma plugin is one file. "--check" only compares.
import fs from 'node:fs';
const read = p => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
// every module keeps its own names inside a function; imports become reads from the modules above it
function wrap(name, file) {
  const out = []; let s = read(file).replace(/^import \{([^}]*)\} from '\.{1,2}\/(\w+)\.mjs';.*$/gm, (_, w, m) => `const {${w}} = ${m};`);
  s = s.replace(/^export (const|(?:async )?function) (\w+)([^\n]*)/gm, (_, k, n, rest) => { out.push(n); return `${k} ${n}${rest}`; });
  if (/^(import|export) /m.test(s)) throw new Error(file + ': an import or export of an unknown form'); return `const ${name} = (() => {\n${s}\nreturn { ${out.join(', ')} };\n})();\n`;
}
const code = [['core', '../core.mjs'], ['search', '../search.mjs'], ['combo', '../combo.mjs'], ['layers', './layers.mjs'], ['ui', './ui.mjs']].map(x => wrap(...x)).join('\n').replace(/^const (combo|layers) = /gm, 'const $1_ = ').replace(/(const \{[^}]*\} = )(combo|layers);/g, '$1$2_;');
if (/<\/script|<!--/.test(code)) throw new Error('the code does not fit into a page');
export const page = read('ui.src.html').replace('/*CODE*/', () => code), file = new URL('ui.html', import.meta.url);
if (process.argv[1] && import.meta.url.endsWith(encodeURI(process.argv[1].split('/').pop())) && !process.env.NODE_TEST_CONTEXT) { if (process.argv[2] === '--check') { if (fs.readFileSync(file, 'utf8') !== page) throw new Error('ui.html is older than its sources: node build.mjs'); } else fs.writeFileSync(file, page); }
