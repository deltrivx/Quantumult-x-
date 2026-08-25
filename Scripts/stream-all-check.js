/**
 * Quantumult X 全能流媒体 & AI 解锁查询脚本
 * 支持平台: Google Gemini / ChatGPT / Claude / Netflix / Disney+ / YouTube Premium
 * 
 * [task_local]
 * event-interaction https://raw.githubusercontent.com/deltrivx/Quantumult-X/main/Scripts/stream-all-check.js, tag=流媒体-AI全能查询, img-url=checkmark.seal.system, enabled=true
 */

const BASE_URL_NF = 'https://www.netflix.com/title/81280792';
const BASE_URL_YTB = 'https://www.youtube.com/premium';
const BASE_URL_DISNEY = 'https://www.disneyplus.com';
const BASE_URL_GPT = 'https://chat.openai.com/cdn-cgi/trace';
const BASE_URL_GEMINI = 'https://gemini.google.com/';
const BASE_URL_CLAUDE = 'https://claude.ai/login';

const arrow = ' ➟ ';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

var opts = { policy: $environment.params };

let result = {
  'title': '  🌐 全能流媒体 & AI 解锁查询',
  'Gemini': '<b>Gemini: </b>检测中...',
  'ChatGPT': '<b>ChatGPT: </b>检测中...',
  'Claude': '<b>Claude: </b>检测中...',
  'YouTube': '<b>YouTube Premium: </b>检测中...',
  'Netflix': '<b>Netflix: </b>检测中...',
  'Disney': '<b>Disneyᐩ: </b>检测中...'
};

const flags = new Map([
  ['US', '🇺🇸'], ['HK', '🇭🇰'], ['TW', '🇹🇼'], ['JP', '🇯🇵'], ['SG', '🇸🇬'],
  ['KR', '🇰🇷'], ['GB', '🇬🇧'], ['DE', '🇩🇪'], ['FR', '🇫🇷'], ['CA', '🇨🇦'],
  ['AU', '🇦🇺'], ['CN', '🇨🇳'], ['IN', '🇮🇳'], ['NL', '🇳🇱'], ['PH', '🇵🇭']
]);

(async () => {
  await Promise.allSettled([
    testGemini(),
    testChatGPT(),
    testClaude(),
    testYTB(),
    testNf(),
    testDisney()
  ]);

  let nodeName = $environment.params;
  let items = [
    result['Gemini'],
    result['ChatGPT'],
    result['Claude'],
    result['Netflix'],
    result['Disney'],
    result['YouTube']
  ];

  let content = '--------------------------------------<br/>' +
    items.join('<br/><br/>') +
    '<br/>--------------------------------------<br/>' +
    '<font color=#CD5C5C><b>节点</b>' + arrow + nodeName + '</font>';

  content = `<p style="text-align: center; font-family: -apple-system; font-size: large;">${content}</p>`;

  $done({ 'title': result['title'], 'htmlMessage': content });
})();

// 1. Google Gemini
function testGemini() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_GEMINI,
      opts: opts,
      timeout: 4500,
      headers: { 'User-Agent': UA }
    }).then(resp => {
      let body = resp.body || '';
      if (resp.statusCode === 200) {
        if (body.includes('is not supported in your country') || body.includes('unsupported_country')) {
          result['Gemini'] = '<b>Google Gemini: </b>未支持 🚫';
        } else {
          result['Gemini'] = '<b>Google Gemini: </b>支持 🎉';
        }
      } else if (resp.statusCode === 403 || resp.statusCode === 451) {
        result['Gemini'] = '<b>Google Gemini: </b>未支持 (区域受限) 🚫';
      } else {
        result['Gemini'] = `<b>Google Gemini: </b>异常 (${resp.statusCode}) ⚠️`;
      }
      resolve();
    }, () => {
      result['Gemini'] = '<b>Google Gemini: </b>检测超时 🚦';
      resolve();
    });
  });
}

// 2. OpenAI / ChatGPT
function testChatGPT() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_GPT,
      opts: opts,
      timeout: 4000,
      headers: { 'User-Agent': UA }
    }).then(resp => {
      if (resp.statusCode === 200) {
        let loc = (resp.body.match(/loc=([A-Z]{2})/) || [])[1] || '';
        let flag = flags.get(loc) || loc;
        if (['CN', 'HK', 'MO', 'RU', 'IR', 'KP'].includes(loc)) {
          result['ChatGPT'] = `<b>ChatGPT: </b>未支持 ⟦${flag}⟧ 🚫`;
        } else {
          result['ChatGPT'] = `<b>ChatGPT: </b>支持 ⟦${flag}⟧ 🎉`;
        }
      } else {
        result['ChatGPT'] = '<b>ChatGPT: </b>未支持 🚫';
      }
      resolve();
    }, () => {
      result['ChatGPT'] = '<b>ChatGPT: </b>检测超时 🚦';
      resolve();
    });
  });
}

// 3. Claude AI
function testClaude() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_CLAUDE,
      opts: opts,
      timeout: 4000,
      headers: { 'User-Agent': UA }
    }).then(resp => {
      if (resp.statusCode === 200) {
        result['Claude'] = '<b>Claude AI: </b>支持 🎉';
      } else if (resp.statusCode === 403 || resp.statusCode === 451) {
        result['Claude'] = '<b>Claude AI: </b>未支持 🚫';
      } else {
        result['Claude'] = `<b>Claude AI: </b>状态 (${resp.statusCode}) ⚠️`;
      }
      resolve();
    }, () => {
      result['Claude'] = '<b>Claude AI: </b>检测超时 🚦';
      resolve();
    });
  });
}

// 4. Netflix
function testNf() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_NF,
      opts: opts,
      timeout: 4500,
      headers: { 'User-Agent': UA }
    }).then(resp => {
      if (resp.statusCode === 200) {
        result['Netflix'] = '<b>Netflix: </b>完整支持 🎉';
      } else if (resp.statusCode === 404) {
        result['Netflix'] = '<b>Netflix: </b>仅支持自制剧 ⚠️';
      } else {
        result['Netflix'] = '<b>Netflix: </b>未支持 🚫';
      }
      resolve();
    }, () => {
      result['Netflix'] = '<b>Netflix: </b>检测超时 🚦';
      resolve();
    });
  });
}

// 5. Disney+
function testDisney() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_DISNEY,
      opts: opts,
      timeout: 4500,
      headers: { 'User-Agent': UA }
    }).then(resp => {
      if (resp.statusCode === 200 && !resp.body.includes('not available in your region')) {
        result['Disney'] = '<b>Disneyᐩ: </b>支持 🎉';
      } else {
        result['Disney'] = '<b>Disneyᐩ: </b>未支持 🚫';
      }
      resolve();
    }, () => {
      result['Disney'] = '<b>Disneyᐩ: </b>检测超时 🚦';
      resolve();
    });
  });
}

// 6. YouTube Premium
function testYTB() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_YTB,
      opts: opts,
      timeout: 4000,
      headers: { 'User-Agent': UA }
    }).then(resp => {
      if (resp.statusCode === 200) {
        let body = resp.body || '';
        if (body.includes('Premium is not available in your country')) {
          result['YouTube'] = '<b>YouTube Premium: </b>未支持 🚫';
        } else {
          let reg = (body.match(/"GL":"([A-Z]{2})"/) || [])[1] || '';
          let flag = flags.get(reg) || reg;
          result['YouTube'] = `<b>YouTube Premium: </b>支持 ⟦${flag}⟧ 🎉`;
        }
      } else {
        result['YouTube'] = '<b>YouTube Premium: </b>未支持 🚫';
      }
      resolve();
    }, () => {
      result['YouTube'] = '<b>YouTube Premium: </b>检测超时 🚦';
      resolve();
    });
  });
}
