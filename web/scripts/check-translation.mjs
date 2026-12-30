// Checks the texts of a language against the English ones, without a build:
//   node scripts/check-translation.mjs de
// Site texts: src/messages/check.ts, the check that the build does too. Docs pages: the same code
// blocks, headings, table rows, `code` and link addresses as in the English page.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';

const web = new URL('..', import.meta.url);
const lang = process.argv[2];
if (!lang) throw new Error('Give a language, for example: de');

// The sources use "@/" and leave out the file name extension, as Next resolves them.
registerHooks({
  resolve(spec, context, next) {
    if (!/^(@\/|\.)/.test(spec) || /\.\w+$/.test(spec)) return next(spec, context);
    const base = spec.startsWith('@/')
      ? new URL(`src/${spec.slice(2)}`, web)
      : new URL(spec, context.parentURL);
    for (const end of ['.ts', '.tsx', '/index.ts'])
      if (existsSync(fileURLToPath(base) + end)) return next(base.href + end, context);
    return next(spec, context);
  },
});

const faults = [];
const { checkShape } = await import('../src/messages/check.ts');
const files = ['ui', 'pages', 'use-cases', 'compare', 'legal', 'account'];
for (const f of files) {
  const own = new URL(`src/messages/${lang}/${f}.ts`, web);
  if (!existsSync(own)) {
    faults.push(`src/messages/${lang}/${f}.ts is missing`);
    continue;
  }
  try {
    const [en, other] = [await import(`../src/messages/en/${f}.ts`), await import(own.href)];
    for (const name of Object.keys(en)) checkShape(en[name], other[name], `${lang}/${f}.${name}`);
  } catch (err) {
    faults.push(err.message);
  }
}

const parts = {
  'code blocks': /^```[\s\S]*?^```/gm,
  headings: /^#+ /gm,
  'table rows': /^\|/gm,
  code: /`[^`\n]+`/g,
  links: /\]\([^)]+\)/g,
};
const docs = new URL('content/docs/', web);
for (const name of readdirSync(docs).filter((n) => /^[a-z]+\.mdx$/.test(n))) {
  const own = new URL(name.replace('.mdx', `.${lang}.mdx`), docs);
  if (!existsSync(own)) {
    faults.push(`${name}: no translation`);
    continue;
  }
  let [en, other] = [readFileSync(new URL(name, docs), 'utf8'), readFileSync(own, 'utf8')];
  for (const [what, re] of Object.entries(parts)) {
    const [a, b] = [en, other].map((s) => (s.match(re) ?? []).sort());
    const lost = a.filter((x) => !b.includes(x));
    const extra = b.filter((x) => !a.includes(x));
    if (a.length !== b.length || lost.length || extra.length)
      faults.push(
        `${name}: ${what}: ${b.length}, English has ${a.length}; lost: ${lost.join(' , ')}; extra: ${extra.join(' , ')}`,
      );
    if (what === 'code blocks') [en, other] = [en.replace(re, ''), other.replace(re, '')];
  }
}

for (const f of faults) console.error(f);
console.log(faults.length ? `${lang}: ${faults.length} faults` : `${lang}: correct`);
process.exitCode = faults.length ? 1 : 0;
