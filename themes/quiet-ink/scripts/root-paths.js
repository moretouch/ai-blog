/* 为部署在子路径（如 GitHub Pages 项目站点 /ai-blog/）时，
 * 给模板/正文里写死的根相对路径（/images/...、/js/... 等）补上 config.root。
 * 已是 http(s)、协议相对 //、data:、#、mailto: 等保持不动；已带 root 的也不重复加。
 */
'use strict';

const root = (hexo.config.root || '/').replace(/\/?$/, '/'); // 规范成以 / 结尾

if (root !== '/') {
  const bare = root.slice(1, -1); // 'ai-blog'

  function fixPath(p) {
    if (!p || p.charAt(0) !== '/' || p.charAt(1) === '/') return p;
    const rest = p.slice(1);
    if (rest === bare || rest.startsWith(bare + '/')) return p;
    return root + rest;
  }

  function fixSrcset(value) {
    return value
      .split(',')
      .map(function (part) {
        return part.replace(/^(\s*)(\S+)/, function (m, ws, u) {
          return ws + fixPath(u);
        });
      })
      .join(',');
  }

  hexo.extend.filter.register('after_render:html', function (str) {
    // href/src/action/poster/content 属性中的根相对路径
    str = str.replace(
      /(\b(?:href|src|action|poster)=["'])(\/(?!\/)[^"']*)(["'])/gi,
      function (m, pre, url, post) {
        return pre + fixPath(url) + post;
      }
    );
    // srcset
    str = str.replace(
      /(\bsrcset=["'])([^"']*)(["'])/gi,
      function (m, pre, val, post) {
        return pre + fixSrcset(val) + post;
      }
    );
    // 内联 style 中的 url(/...)
    str = str.replace(/url\((\s*['"]?)(\/(?!\/)[^'")\s]*)(['"]?\s*)\)/gi, function (m, pre, url, post) {
      return 'url(' + pre + fixPath(url) + post + ')';
    });
    return str;
  });
}
