const fs = require('fs');
const path = require('path');

function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(file));
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = [
  ...walkDir('./app'),
  ...walkDir('./components')
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  // Swap zinc for slate (subtle dark blue-gray)
  content = content.replace(/zinc/g, 'slate');
  
  // Swap hardcoded near-blacks in Hero and elsewhere to slate-950 / slate-900 hexes
  content = content.replace(/#050505/g, '#020617');
  content = content.replace(/#09090b/g, '#0f172a');
  
  // Capitalized Zinc -> Slate
  content = content.replace(/Zinc/g, 'Slate');

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Updated theme in ${file}`);
  }
});
