// Use our own home page, tag cloud and timeline layouts instead of the Fluid theme's.
// The theme is reinstalled on every deploy, so do not edit it in node_modules.
const fs = require('fs');
const path = require('path');

hexo.extend.filter.register('before_generate', () => {
  ['index.ejs', 'tags.ejs', 'archive.ejs'].forEach((name) => {
    hexo.theme.setView(name, fs.readFileSync(path.join(hexo.base_dir, 'custom_layout', name), 'utf8'));
  });
});

// Our own footer and animated night sky on every page.
hexo.extend.filter.register('theme_inject', (injects) => {
  injects.footer.file('default', path.join(hexo.base_dir, 'custom_layout', 'footer.ejs'));
  injects.bodyBegin.file('starfield', path.join(hexo.base_dir, 'custom_layout', 'starfield.ejs'));
});

// With category.enable: false in _config.fluid.yml, forget the categories of all posts before the
// pages are made. The posts keep them in their front matter.
hexo.extend.filter.register('before_generate', async () => {
  if (hexo.theme.config.category.enable !== false) return;
  await hexo.database.model('PostCategory').remove({});
  await hexo.database.model('Category').remove({});
  hexo.locals.invalidate();
});
