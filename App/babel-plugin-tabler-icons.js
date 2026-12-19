// 🧹 19/12/2026 — `import { IconX } from '@tabler/icons-react-native'` portava a l'APK
// les ~6.000 icones de la llibreria (Metro no fa tree-shaking): 6.151 dels 7.973 mòduls
// del bundle. Aquest plugin reescriu cada icona al seu propi fitxer
// (`@tabler/icons-react-native/IconX`, via el camp `exports` del paquet), així només
// entren les que es fan servir. Les pantalles continuen important com sempre.
const fs = require('fs');
const path = require('path');

const PKG = '@tabler/icons-react-native';

// Alguns noms són àlies d'un altre fitxer (Icon123 → IconNumber123): es llegeixen del barrel
let aliases = null;
function fileFor(name) {
  if (!aliases) {
    aliases = new Map();
    try {
      const barrel = fs.readFileSync(
        path.join(path.dirname(require.resolve(`${PKG}/package.json`)), 'dist/esm/tabler-icons-react-native.mjs'), 'utf8');
      const re = /export \{([^}]+)\} from '\.\/icons\/(\w+)\.mjs'/g;
      let m;
      while ((m = re.exec(barrel))) {
        for (const part of m[1].split(',')) {
          const as = part.trim().match(/^default as (\w+)$/);
          if (as) aliases.set(as[1], m[2]);
        }
      }
    } catch { /* sense barrel: es fa servir el nom tal qual */ }
  }
  return aliases.get(name) ?? name;
}

module.exports = function tablerIcons({ types: t }) {
  return {
    name: 'tabler-icons-per-file',
    visitor: {
      ImportDeclaration(p) {
        if (p.node.source.value !== PKG || p.node.importKind === 'type') return;
        const icons = [], rest = [];
        for (const s of p.node.specifiers) {
          const isIcon = t.isImportSpecifier(s) && s.importKind !== 'type'
            && t.isIdentifier(s.imported) && /^Icon[A-Z0-9]/.test(s.imported.name);
          (isIcon ? icons : rest).push(s);
        }
        if (!icons.length) return;
        const out = icons.map(s => t.importDeclaration(
          [t.importDefaultSpecifier(t.identifier(s.local.name))],
          t.stringLiteral(`${PKG}/${fileFor(s.imported.name)}`),
        ));
        if (rest.length) out.unshift(t.importDeclaration(rest, t.stringLiteral(PKG)));
        p.replaceWithMultiple(out);
      },
    },
  };
};
