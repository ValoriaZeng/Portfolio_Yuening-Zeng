// Use our own home page layout instead of the Fluid theme's.
// The theme is reinstalled on every deploy, so do not edit it in node_modules.
const fs = require('fs');
const path = require('path');

hexo.extend.filter.register('before_generate', () => {
  const file = path.join(hexo.base_dir, 'custom_layout', 'index.ejs');
  hexo.theme.setView('index.ejs', fs.readFileSync(file, 'utf8'));
});

// Our own footer and animated night sky on every page.
hexo.extend.filter.register('theme_inject', (injects) => {
  injects.footer.file('default', path.join(hexo.base_dir, 'custom_layout', 'footer.ejs'));
  injects.bodyBegin.file('starfield', path.join(hexo.base_dir, 'custom_layout', 'starfield.ejs'));
});
