const fs = require('fs');
const path = require('path');

function findFiles(dir, target) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory() && file !== 'node_modules' && file !== '.git') {
      results = results.concat(findFiles(filePath, target));
    } else if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
      const content = fs.readFileSync(filePath, 'utf8');
      if (content.includes(target)) {
        results.push(filePath);
      }
    }
  }
  return results;
}

const files = findFiles('./src', 'Download CV');
console.log('Files with "Download CV":', files);

files.forEach(file => {
  let code = fs.readFileSync(file, 'utf8');
  // Replace any href starting with /uploads/ or backend URL missing the port
  code = code.replace(/href=[`"']\/uploads\//g, 'href={`http://localhost:1008/uploads/');
  // Handle cases where the URL is built dynamically but missing the base
  code = code.replace(/href=[`"']http:\/\/localhost:1008\/uploads\//g, 'href={`http://localhost:1008/uploads/');
  
  fs.writeFileSync(file, code, 'utf8');
  console.log(`✅ Updated links in ${file}`);
});
