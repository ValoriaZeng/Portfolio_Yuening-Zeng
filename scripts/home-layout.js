// Use our own home page, tag cloud, timeline and skills layouts instead of the Fluid theme's.
// The theme is reinstalled on every deploy, so do not edit it in node_modules.
const fs = require('fs');
const path = require('path');

hexo.extend.filter.register('before_generate', () => {
  ['index.ejs', 'tags.ejs', 'tag.ejs', 'archive.ejs', 'skills.ejs', 'word-cloud.ejs', 'opening.ejs', 'locus.ejs', 'starfield.ejs'].forEach((name) => {
    hexo.theme.setView(['word-cloud.ejs', 'opening.ejs', 'locus.ejs', 'starfield.ejs'].includes(name) ? '_partials/' + name : name, fs.readFileSync(path.join(hexo.base_dir, 'custom_layout', name), 'utf8'));
  });
});

// Our own footer on every page.
hexo.extend.filter.register('theme_inject', (injects) => {
  injects.footer.file('default', path.join(hexo.base_dir, 'custom_layout', 'footer.ejs'));
});

// With category.enable: false in _config.fluid.yml, forget the categories of all posts before the
// pages are made. The posts keep them in their front matter.
hexo.extend.filter.register('before_generate', async () => {
  if (hexo.theme.config.category.enable !== false) return;
  await hexo.database.model('PostCategory').remove({});
  await hexo.database.model('Category').remove({});
  hexo.locals.invalidate();
});

// The home page shows all posts, so there is no Archives in the menu and footer. The page itself stays.
hexo.extend.filter.register('before_generate', () => {
  const { navbar } = hexo.theme.config;
  navbar.menu = navbar.menu.filter((m) => m.key !== 'archive');
});

// "A | B" for class split in custom.css: when B does not fit it starts a new line, without the bar.
hexo.extend.helper.register('split_bar', (parts) => parts.filter(Boolean)
  .map((p) => `<span class="part">${require('hexo-util').escapeHTML(p)}</span>`).join('<span class="sr-only"> | </span>'));

// Label from "status" in the front matter of a post (or of an entry in profile.yml), on the home page and at
// the top of the post. A status that starts with "In " (In development) is still going on and gets a pulsing dot.
const statusPill = (status) => !status ? '' :
  `<span class="status${/^in /i.test(status) ? ' active' : ''}">${require('hexo-util').escapeHTML(String(status))}</span>`;
hexo.extend.helper.register('status_pill', statusPill);
hexo.extend.filter.register('after_post_render', (data) => {
  if (data.layout === 'post' && data.status) data.content = `<p class="post-status">${statusPill(data.status)}</p>\n${data.content}`;
});

// Title at the top of a post: "Organization | Role" on two lines (class title-role in custom.css).
hexo.extend.filter.register('after_render:html', (html) => html.replace(/(<span id="subtitle">[^<|]+?) \| ([^<|]+)(<\/span>)/,
  '$1<span class="sr-only"> | </span><span class="title-role">$2</span>$3'));
