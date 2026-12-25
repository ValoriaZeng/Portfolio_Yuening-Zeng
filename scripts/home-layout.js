// Use our own home page, tag cloud, timeline and skills layouts instead of the Fluid theme's.
// The theme is reinstalled on every deploy, so do not edit it in node_modules.
const fs = require('fs');
const path = require('path');

hexo.extend.filter.register('before_generate', () => {
  ['index.ejs', 'tags.ejs', 'archive.ejs', 'skills.ejs', 'word-cloud.ejs'].forEach((name) => {
    hexo.theme.setView(name === 'word-cloud.ejs' ? '_partials/' + name : name, fs.readFileSync(path.join(hexo.base_dir, 'custom_layout', name), 'utf8'));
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

// With home_layout: journey in source/_data/profile.yml the home page is the timeline: no Archives in
// the menu and footer. The page itself stays.
let menu;
hexo.extend.filter.register('before_generate', () => {
  const { navbar } = hexo.theme.config;
  menu = menu || navbar.menu;
  const journey = hexo.locals.get('data').profile.home_layout === 'journey';
  navbar.menu = journey ? menu.filter((m) => m.key !== 'archive') : menu;
});

// "A | B" for class split in custom.css: when B does not fit it starts a new line, without the bar.
hexo.extend.helper.register('split_bar', (parts) => parts.filter(Boolean)
  .map((p) => `<span class="part">${require('hexo-util').escapeHTML(p)}</span>`).join('<span class="sr-only"> | </span>'));
