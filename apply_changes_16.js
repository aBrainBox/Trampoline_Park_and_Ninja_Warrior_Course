const fs = require('fs');
const path = require('path');

const dir = __dirname;
const faviconSvgPath = path.join(dir, 'assets', 'img', 'favicon.svg');

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="url(#hexGrad)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">
  <defs>
    <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B5CF6" /> 
      <stop offset="50%" stop-color="#3B82F6" /> 
      <stop offset="100%" stop-color="#06B6D4" /> 
    </linearGradient>
  </defs>
  <path d="M 50 15 L 20 32 L 20 68 L 50 85 L 80 68 L 80 50 L 50 50 L 50 65 L 35 56" />
</svg>`;

fs.writeFileSync(faviconSvgPath, svgContent, 'utf8');

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace favicon.png with favicon.svg
  content = content.replace(/href="assets\/img\/favicon\.png"/g, 'href="assets/img/favicon.svg"');
  
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Created favicon.svg and updated all HTML files.');
