/* quiet-ink 主题辅助：字数 / 阅读时长 / 相关文章 / 系列导航 / 本地搜索索引 */
'use strict';

function plainText(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/* 中文按字计、英文按词计的混合字数 */
hexo.extend.helper.register('word_count', function (html) {
  const text = plainText(html);
  const cjk = (text.match(/[一-鿿぀-ヿ가-힯]/g) || []).length;
  const words = (text.replace(/[一-鿿぀-ヿ가-힯]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  return cjk + words;
});

/* 阅读时长：中文约 400 字/分钟，向上取整，最少 1 分钟 */
hexo.extend.helper.register('reading_time', function (html) {
  const n = this.word_count(html);
  return Math.max(1, Math.ceil(n / 400));
});

hexo.extend.helper.register('plain_text', plainText);

/* 封面小图路径：/images/covers/chip.webp -> /images/covers/chip-800.webp */
hexo.extend.helper.register('cover_small', function (cover) {
  if (!cover) return '';
  return cover.replace(/(\.[a-z0-9]+)$/i, '-800$1');
});

/* 相关文章：同分类 +3、同标签每个 +2、同系列 +1，按分数与日期排序 */
hexo.extend.helper.register('related_posts', function (post, limit) {
  const max = limit || 3;
  const catIds = new Set((post.categories || []).map((c) => c._id));
  const tagIds = new Set((post.tags || []).map((t) => t._id));
  return this.site.posts
    .filter((p) => p._id !== post._id)
    .map((p) => {
      let score = 0;
      (p.categories || []).forEach((c) => { if (catIds.has(c._id)) score += 3; });
      (p.tags || []).forEach((t) => { if (tagIds.has(t._id)) score += 2; });
      if (post.series && p.series === post.series) score += 1;
      return { post: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.post.date - a.post.date)
    .slice(0, max)
    .map((x) => x.post);
});

/* 同系列文章（按发布时间正序），用于文末系列导航 */
hexo.extend.helper.register('series_posts', function (post) {
  if (!post.series) return [];
  return this.site.posts
    .filter((p) => p.series === post.series)
    .sort((a, b) => a.date - b.date)
    .toArray();
});

/* 本地搜索索引：编译时生成 /search.json，前端懒加载 */
hexo.extend.generator.register('quiet-ink-search', function (locals) {
  const posts = locals.posts.sort('-date').map((p) => ({
    title: p.title,
    url: this.config.root + p.path,
    date: p.date.clone().tz('Asia/Shanghai').format('YYYY-MM-DD'),
    kicker: p.kicker || '',
    categories: (p.categories || []).map((c) => c.name),
    tags: (p.tags || []).map((t) => t.name),
    description: p.description || '',
    text: plainText(p.content).slice(0, 4000)
  }));
  return {
    path: 'search.json',
    data: JSON.stringify({ generated: new Date().toISOString(), posts })
  };
});
