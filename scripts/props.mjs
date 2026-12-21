// Gera a referência de props do site a partir dos tipos de packages/ui/src/core.
// `--check` falha se o JSON versionado divergir dos tipos (roda no `pnpm check`).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CORE = join(ROOT, 'packages', 'ui', 'src', 'core');
const OUT = join(ROOT, 'apps', 'site', 'src', 'generated', 'props.json');
const ts = createRequire(join(ROOT, 'packages', 'ui', 'package.json'))('typescript');

const FILES = ['components.ts', 'types.ts', 'form.ts', 'chat.ts', 'sheet.ts', 'layout.ts', 'templates.tsx'].map(
  (f) => join(CORE, f)
);

const program = ts.createProgram(FILES, {
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: true,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
});
const checker = program.getTypeChecker();
const FLAGS = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

const result = {};
for (const file of FILES) {
  const source = program.getSourceFile(file);
  ts.forEachChild(source, (node) => {
    if (!ts.isTypeAliasDeclaration(node) || !node.name.text.endsWith('Props')) return;
    if (!node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) return;
    const type = checker.getTypeAtLocation(node.name);
    const props = checker.getPropertiesOfType(type).map((p) => {
      const decl = p.valueDeclaration ?? p.declarations?.[0];
      const t = checker.getTypeOfSymbolAtLocation(p, decl ?? node);
      const optional = (p.flags & ts.SymbolFlags.Optional) !== 0;
      // Formata o tipo declarado, e não o resolvido, para manter aliases como ReactNode.
      const declared = decl && ts.isPropertySignature(decl) && decl.type ? decl.type.getText() : null;
      const text = (declared ?? checker.typeToString(t, undefined, FLAGS))
        .replace(/\s+/g, ' ')
        .replace(/ \| undefined$/, '');
      return {
        name: p.name,
        type: text,
        required: !optional,
        doc: ts.displayPartsToString(p.getDocumentationComment(checker)).replace(/\s+/g, ' ').trim(),
      };
    });
    result[node.name.text.replace(/Props$/, '')] = props;
  });
}

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
const json = JSON.stringify(sorted, null, 2) + '\n';

if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n');
  } catch {}
  if (current !== json) {
    console.error('props.json desatualizado: rode `node scripts/props.mjs`.');
    process.exit(1);
  }
  console.log(`props ok: ${Object.keys(sorted).length} componentes`);
} else {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, json);
  console.log(`props: ${Object.keys(sorted).length} componentes em ${OUT}`);
}
