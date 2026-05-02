const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Convert requires to imports
  // const { A, B } = require('./module'); -> import { A, B } from './module.js';
  content = content.replace(/const\s+(\{[\s\S]*?\})\s*=\s*require\(['"]([^'"]+)['"]\);?/g, (match, vars, dep) => {
    if (dep.startsWith('.')) dep += '.js';
    return `import ${vars} from '${dep}';`;
  });

  // const A = require('./module'); -> import A from './module.js';
  content = content.replace(/const\s+([a-zA-Z0-9_]+)\s*=\s*require\(['"]([^'"]+)['"]\);?/g, (match, varName, dep) => {
    if (dep.startsWith('.')) dep += '.js';
    return `import ${varName} from '${dep}';`;
  });

  // Convert module.exports
  // module.exports = { A, B }; -> export { A, B };
  content = content.replace(/module\.exports\s*=\s*(\{[\s\S]*?\});?/g, 'export $1;');

  // module.exports = A; -> export default A;
  content = content.replace(/module\.exports\s*=\s*([a-zA-Z0-9_]+);?/g, 'export default $1;');

  fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.js')) {
      processFile(fullPath);
    }
  });
}

// Update package.json
const pkgPath = path.join(__dirname, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.type = "module";
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf8');

// Process directories
['config', 'controllers', 'middleware', 'models', 'routes'].forEach(d => walkDir(path.join(__dirname, d)));

console.log('Conversion complete!');
