const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

const hexagonLogoSvg = `<svg class="logo-icon-svg" width="36" height="36" viewBox="0 0 100 100" fill="none" stroke="url(#hexGrad)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));">
  <defs>
    <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B5CF6"></stop> 
      <stop offset="50%" stop-color="#3B82F6"></stop> 
      <stop offset="100%" stop-color="#06B6D4"></stop> 
    </linearGradient>
  </defs>
  <path d="M 50 15 L 20 32 L 20 68 L 50 85 L 80 68 L 80 50 L 50 50 L 50 65 L 35 56"></path>
</svg>`;

const logoRegex = /<svg class="logo-icon-svg"[^>]*>[\s\S]*?<\/svg>/g;

// Regex to capture the entire block of auth buttons (the nested divs and login/signup links)
// We will look for anything starting with <a href="login.html" or <div style="display: flex; gap: 0.5rem;" up to </div> or </a> before </div>\s*</div>\s*</header>
// Actually, it's safer to use a regex that matches the messed up block.
// In the desktop header, it comes after the hamburger button or before it?
// Looking at index.html: it's after the hamburger button.
// <button class="hamburger" ...>...</button>\s*<div style="display: flex; gap: 0.5rem;"><div ...>...</div>

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // 1. Redesign logo to hexagon
  content = content.replace(logoRegex, hexagonLogoSvg);

  if (file !== 'dashboard.html') {
    // 2. Fix desktop auth buttons
    // We want to replace the whole messy auth block with a single Login button.
    // The messy block starts with <div style="display: flex; gap: 0.5rem;"> or <a href="login.html"
    // and ends right before </div>\s*</div>\s*</header>
    
    // Let's use a function to find the header actions block and replace the auth part
    content = content.replace(/(<div class="header-actions">[\s\S]*?<button class="hamburger"[^>]*>[\s\S]*?<\/button>\s*)([\s\S]*?)(<\/div>\s*<\/div>\s*<\/header>)/i, (match, p1, p2, p3) => {
        return p1 + '<a href="login.html" class="btn btn-primary" id="loginBtn">Login</a>\n        ' + p3;
    });

    // 3. Fix mobile auth buttons
    // The mobile auth block is at the end of <ul class="mobile-nav-menu">
    // We replace the messy block with a single Login button
    content = content.replace(/(<ul class="mobile-nav-menu">[\s\S]*?)(<a href="login\.html"[\s\S]*?Sign Up<\/a>(?:<\/div>)?|<li style="margin-top: 2rem;"><a href="login\.html"[\s\S]*?Sign Up<\/a>(?:<\/div>)?<\/li>)\s*(<\/ul>)/i, (match, p1, p2, p3) => {
        return p1 + '<li style="margin-top: 2rem;"><a href="login.html" class="btn btn-primary" style="display: block; text-align: center;">Login</a></li>\n      ' + p3;
    });
    
    // Also cover the case where mobile nav buttons are messed up like desktop
    content = content.replace(/(<ul class="mobile-nav-menu">[\s\S]*?)(<li style="margin-top: 2rem;">[\s\S]*?Login<\/a>[\s\S]*?Sign Up<\/a>.*?<\/li>)\s*(<\/ul>)/i, (match, p1, p2, p3) => {
        return p1 + '<li style="margin-top: 2rem;"><a href="login.html" class="btn btn-primary" style="display: block; text-align: center;">Login</a></li>\n      ' + p3;
    });
  }

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed', file);
  }
}
