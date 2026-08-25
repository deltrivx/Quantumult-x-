/**
 * 百度系防唤醒 / 去 App 拦截 / 自动展开全文 (Quantumult X 重写脚本)
 * 适用: m.baidu.com, tieba.baidu.com, haokan.baidu.com, zhidao.baidu.com, baijiahao.baidu.com 等
 * 
 * [rewrite_local]
 * ^https?:\/\/(www|m|tieba|haokan|zhidao|baijiahao|mbd)\.baidu\.com\/(.*) url script-response-body https://cdn.jsdelivr.net/gh/deltrivx/Quantumult-X@main/baidu-noapp.js
 * 
 * [mitm]
 * hostname = *.baidu.com
 */

let body = $response.body;

if (body && typeof body === "string") {
  // 1. 静态字符串与 Scheme 清洗
  body = body.replace(/baiduboxapp:\/\/[^"'\\s<)]+/gi, "");
  body = body.replace(/baiduboxlite:\/\/[^"'\\s<)]+/gi, "");
  body = body.replace(/bdapp:\/\/[^"'\\s<)]+/gi, "");
  body = body.replace(/baiduhaokan:\/\/[^"'\\s<)]+/gi, "");
  body = body.replace(/tieba:\/\/[^"'\\s<)]+/gi, "");

  // 2. 静态属性与字段抹除
  body = body.replace(/"openapp"\s*:\s*true/gi, '"openapp":false');
  body = body.replace(/"invokeApp"\s*:\s*true/gi, '"invokeApp":false');
  body = body.replace(/"launchApp"\s*:\s*true/gi, '"launchApp":false');
  body = body.replace(/"smartapp"\s*:\s*true/gi, '"smartapp":false');
  body = body.replace(/"openBox"\s*:\s*true/gi, '"openBox":false');
  body = body.replace(/"wiseopen"\s*:\s*true/gi, '"wiseopen":false');

  // 3. 注入前端主动防御钩子与样式 (核心：拦截运行时 JS 动态唤醒 + 自动展开全文)
  const injectShield = `
<style id="anti-baidu-app-css">
/* 1. 强行展开全文与解除遮罩截断 */
.packup-wrapper, .content-mask, .fold-wrapper, .c-result-content-full-btn,
.unfold-btn, .read-all, .read-all-btn, .curtain, .mask-wrapper,
[class*="fold-mask"], [class*="content-mask"], [class*="unfold-box"],
[class*="gradient"], [class*="packup"], [class*="fold-wrap"],
.feed-load-more, .btn-more, .expand-btn, .layer-item {
  display: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
  height: 0 !important;
  pointer-events: none !important;
}

/* 2. 解除正文限高与文本截断 */
.main-content, .article-content, .c-result-content, .content,
.post_bubble_middle, [class*="content-wrapper"], [class*="article-detail"],
[class*="main-body"], [class*="clamped"], [class*="ellipsis"] {
  max-height: none !important;
  height: auto !important;
  -webkit-line-clamp: none !important;
  line-clamp: none !important;
  overflow: visible !important;
}

/* 3. 隐藏浮动/底部/顶部打开 App 引导条 */
[class*="openapp"], [id*="openapp"],
[class*="open-app"], [id*="open-app"],
[class*="invoke"], [id*="invoke"],
[class*="launch"], [id*="launch"],
[class*="smartapp"], [id*="smartapp"],
[class*="appBtn"], [id*="appBtn"],
[class*="callApp"], [id*="callApp"],
[class*="call-up"], [class*="callup"],
[class*="download-bar"], [class*="top-banner"],
[class*="bottom-bar"], [class*="float-bar"],
.callbox, .nav-bar-guide, .header-open-app,
.footer-open-app, .tb-callup-btn, .client-guide {
  display: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
  pointer-events: none !important;
}
</style>

<script id="anti-baidu-app-hook">
(function() {
  'use strict';

  // 1. 禁用百度系全局唤端 Bridge / 客户端对象
  const noop = function() {};
  const blockedObj = {
    invoke: noop,
    call: noop,
    open: noop,
    launch: noop,
    invokeApp: noop,
    openApp: noop,
    openBox: noop,
    smartApp: noop,
    isBox: false,
    isBaiduBox: false
  };

  try {
    Object.defineProperty(window, 'baiduboxapp', { get: () => undefined, set: noop });
    Object.defineProperty(window, 'BaiduBoxApp', { get: () => undefined, set: noop });
    Object.defineProperty(window, 'swan', { get: () => blockedObj, set: noop });
  } catch (e) {}

  // 2. 劫持 Scheme / Universal Link 跳转
  const isBlockScheme = (url) => {
    if (!url || typeof url !== 'string') return false;
    return /^(baiduboxapp|baiduboxlite|bdapp|baiduhaokan|tieba|bdtb|baidutb):\/\//i.test(url) ||
           /boxservice\.baidu\.com\/box\/ublink/i.test(url) ||
           /m\.baidu\.com\/tc\?.*app=/i.test(url);
  };

  // 劫持 location.href 写入
  try {
    const originalLocation = window.location;
    let fakeHref = originalLocation.href;
    Object.defineProperty(window, 'location', {
      set: function(val) {
        if (isBlockScheme(val)) {
          console.log('[Anti-App] Blocked window.location navigate to: ' + val);
          return;
        }
        originalLocation.href = val;
      },
      get: function() {
        return originalLocation;
      }
    });
  } catch(e) {}

  // 劫持动态 a 标签 / iframe 点击与创建
  try {
    const origCreateElement = document.createElement;
    document.createElement = function(tagName) {
      const elem = origCreateElement.apply(this, arguments);
      if (tagName && (tagName.toLowerCase() === 'a' || tagName.toLowerCase() === 'iframe')) {
        const origSetAttribute = elem.setAttribute;
        elem.setAttribute = function(name, val) {
          if ((name === 'href' || name === 'src') && isBlockScheme(val)) {
            console.log('[Anti-App] Blocked dynamic element ' + name + ': ' + val);
            return;
          }
          return origSetAttribute.apply(this, arguments);
        };
      }
      return elem;
    };
  } catch(e) {}

  // 3. 页面就绪后定时扫描并解除内容折叠
  function releaseContent() {
    // 自动点击展开全文按钮
    const unfoldButtons = document.querySelectorAll('.unfold-btn, .c-result-content-full-btn, .read-all, .packup-wrapper, [class*="unfold-btn"]');
    unfoldButtons.forEach(btn => {
      try {
        btn.click();
      } catch(e) {}
    });

    // 强行重置文章限高
    const containers = document.querySelectorAll('.main-content, .article-content, .c-result-content, [class*="content-wrapper"]');
    containers.forEach(el => {
      el.style.setProperty('max-height', 'none', 'important');
      el.style.setProperty('height', 'auto', 'important');
      el.style.setProperty('-webkit-line-clamp', 'none', 'important');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', releaseContent);
  } else {
    releaseContent();
  }
  setTimeout(releaseContent, 500);
  setTimeout(releaseContent, 1500);
})();
</script>
`;

  if (body.includes("<head>")) {
    body = body.replace("<head>", "<head>" + injectShield);
  } else if (body.includes("</head>")) {
    body = body.replace("</head>", injectShield + "</head>");
  } else {
    body = injectShield + body;
  }
}

$done({ body });
