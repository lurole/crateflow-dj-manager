import fs from 'node:fs';

const files = [
  'index.html', 'styles.css', 'landing.css',
  'clipboard-import.js', 'matching.js', 'mix-compatibility.js', 'beatport-export.js',
  'lib/playlist-model.js', 'lib/playlist-editor.js', 'lib/library-backup.js', 'app.js',
];

fs.mkdirSync('dist/lib', { recursive: true });
for (const file of files) fs.copyFileSync(file, 'dist/' + file);
fs.cpSync('assets', 'dist/assets', { recursive: true });
console.log('CRATEFLOW static site built in dist/');
