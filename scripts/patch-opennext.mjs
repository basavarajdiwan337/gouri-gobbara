import fs from 'fs';
import path from 'path';

const targetFile = path.join(
  process.cwd(),
  'node_modules',
  '@opennextjs',
  'cloudflare',
  'dist',
  'cli',
  'build',
  'patches',
  'plugins',
  'load-manifest.js'
);

if (fs.existsSync(targetFile)) {
  let content = fs.readFileSync(targetFile, 'utf-8');
  let changed = false;

  if (content.includes('**/{*-manifest,required-server-files,prefetch-hints}.json')) {
    content = content.replace(
      '**/{*-manifest,required-server-files,prefetch-hints}.json',
      '**/{*-manifest,required-server-files,prefetch-hints,preview-props}.json'
    );
    changed = true;
  }

  if (
    content.includes('p.endsWith("prefetch-hints")') &&
    !content.includes('p.endsWith("preview-props")')
  ) {
    content = content.replace(
      'p.endsWith("prefetch-hints")',
      'p.endsWith("prefetch-hints") ||\n        p.endsWith("preview-props")'
    );
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(targetFile, content, 'utf-8');
    console.log('[patch-opennext] Successfully patched preview-props support into @opennextjs/cloudflare');
  } else {
    console.log('[patch-opennext] @opennextjs/cloudflare already contains preview-props patch');
  }
}
