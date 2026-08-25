/***

Thanks to & modified from 
1. https://github.com/KOP-XIAO/QuantumultX (Original Author)
2. https://gist.githubusercontent.com/Hyseen/b06e911a41036ebc36acf04ddebe7b9a/raw/nf_check.js
3. https://github.com/AtlantisGawrGura/Quantumult-X-Scripts/blob/main/media.js
4. https://github.com/CoiaPrant/MediaUnlock_Test/blob/main/check.sh
5. https://github.com/Netflixxp/chatGPT/blob/main/chat.sh

For Quantumult-X 598+ ONLY!!

2026 Enhanced Version:
- 保留原版全部流媒体检测：Netflix / Disney+ / YouTube Premium / Dazn / Paramount+ / Discovery+ / ChatGPT
- 新增 AI 平台检测：Google Gemini / Claude AI
- 新增主流媒体检测：Spotify / TikTok / 台湾巴哈姆特动画疯
- 完整保留节点策略组状态获取与原生 UI 弹窗

[task_local]
event-interaction https://cdn.jsdelivr.net/gh/deltrivx/Quantumult-X@main/Scripts/stream-all-check.js, tag=流媒体-AI全能查询, img-url=checkmark.seal.system, enabled=true

**/

const BASE_URL = 'https://www.netflix.com/title/';
const BASE_URL_YTB = "https://www.youtube.com/premium";
const BASE_URL_DISNEY = 'https://www.disneyplus.com';
const BASE_URL_Dazn = "https://startup.core.indazn.com/misl/v5/Startup";
const BASE_URL_Param = "https://www.paramountplus.com/";
const FILM_ID = 81280792;
const [密钥] = "[密钥]";
const BASE_URL_Discovery = "https://us1-prod-direct.discoveryplus.com/users/me";
const BASE_URL_GPT = 'https://chat.openai.com/';
const Region_URL_GPT = 'https://chat.openai.com/cdn-cgi/trace';

// 新增检测源
const BASE_URL_GEMINI = 'https://gemini.google.com/';
const BASE_URL_CLAUDE = 'https://claude.ai/login';
const BASE_URL_TIKTOK = 'https://www.tiktok.com/';
const BASE_URL_BAHAMUT = 'https://ani.gamer.com.tw/ajax/token.php?adID=89003&sn=14667';
const BASE_URL_SPOTIFY = 'https://spclient.wg.spotify.com/signup/public/v1/account';

const arrow = " ➟ ";
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

// 状态常量
const STATUS_COMING = 2;
const STATUS_AVAILABLE = 1;
const STATUS_NOT_AVAILABLE = 0;
const STATUS_TIMEOUT = -1;
const STATUS_ERROR = -2;

var opts = {
  policy: $environment.params
};

var opts1 = {
  policy: $environment.params,
  redirection: false
};

var flags = new Map([
  ["AC","🇦🇨"],["AE","🇦🇪"],["AF","🇦🇫"],["AI","🇦🇮"],["AL","🇦🇱"],["AM","🇦🇲"],["AQ","🇦🇶"],["AR","🇦🇷"],
  ["AS","🇦🇸"],["AT","🇦🇹"],["AU","🇦🇺"],["AW","🇦🇼"],["AX","🇦🇽"],["AZ","🇦🇿"],["BA","🇧🇦"],["BB","🇧🇧"],
  ["BD","🇧🇩"],["BE","🇧🇪"],["BF","🇧🇫"],["BG","🇧🇬"],["BH","🇧🇭"],["BI","🇧🇮"],["BJ","🇧🇯"],["BM","🇧🇲"],
  ["BN","🇧🇳"],["BO","🇧🇴"],["BR","🇧🇷"],["BS","🇧🇸"],["BT","🇧🇹"],["BV","🇧🇻"],["BW","🇧🇼"],["BY","🇧🇾"],
  ["BZ","🇧🇿"],["CA","🇨🇦"],["CF","🇨🇫"],["CH","🇨🇭"],["CK","🇨🇰"],["CL","🇨🇱"],["CM","🇨🇲"],["CN","🇨🇳"],
  ["CO","🇨🇴"],["CP","🇨🇵"],["CR","🇨🇷"],["CU","🇨🇺"],["CV","🇨🇻"],["CW","🇨🇼"],["CX","🇨🇽"],["CY","🇨🇾"],
  ["CZ","🇨🇿"],["DE","🇩🇪"],["DG","🇩🇬"],["DJ","🇩🇯"],["DK","🇩🇰"],["DM","🇩🇲"],["DO","🇩🇴"],["DZ","🇩🇿"],
  ["EA","🇪🇦"],["EC","🇪🇨"],["EE","🇪🇪"],["EG","🇪🇬"],["EH","🇪🇭"],["ER","🇪🇷"],["ES","🇪🇸"],["ET","🇪🇹"],
  ["EU","🇪🇺"],["FI","🇫🇮"],["FJ","🇫🇯"],["FK","🇫🇰"],["FM","🇫🇲"],["FO","🇫🇴"],["FR","🇫🇷"],["GA","🇬🇦"],
  ["GB","🇬🇧"],["HK","🇭🇰"],["HU","🇭🇺"],["ID","🇮🇩"],["IE","🇮🇪"],["IL","🇮🇱"],["IM","🇮🇲"],["IN","🇮🇳"],
  ["IS","🇮🇸"],["IT","🇮🇹"],["JP","🇯🇵"],["KR","🇰🇷"],["LU","🇱🇺"],["MO","🇲🇴"],["MX","🇲🇽"],["MY","🇲🇾"],
  ["NL","🇳🇱"],["PH","🇵🇭"],["RO","🇷🇴"],["RS","🇷🇸"],["RU","🇷🇺"],["RW","🇷🇼"],["SA","🇸🇦"],["SB","🇸🇧"],
  ["SC","🇸🇨"],["SD","🇸🇩"],["SE","🇸🇪"],["SG","🇸🇬"],["TH","🇹🇭"],["TN","🇹🇳"],["TO","🇹🇴"],["TR","🇹🇷"],
  ["TV","🇹🇻"],["TW","🇹🇼"],["UK","🇬🇧"],["UM","🇺🇲"],["US","🇺🇸"],["UY","🇺🇾"],["UZ","🇺🇿"],["VA","🇻🇦"],
  ["VE","🇻🇪"],["VG","🇻🇬"],["VI","🇻🇮"],["VN","🇻🇳"],["ZA","🇿🇦"]
]);

let result = {
  "title": '    📺  流媒体 & AI 服务查询',
  "YouTube": '<b>YouTube: </b>检测失败，请重试 ❗️',
  "Netflix": '<b>Netflix: </b>检测失败，请重试 ❗️',
  "Disney": "<b>Disneyᐩ: </b>检测失败，请重试 ❗️",
  "ChatGPT": "<b>ChatGPT: </b>检测失败，请重试 ❗️",
  "Gemini": "<b>Gemini: </b>检测失败，请重试 ❗️",
  "Claude": "<b>Claude: </b>检测失败，请重试 ❗️",
  "Dazn": "<b>Dazn: </b>检测失败，请重试 ❗️",
  "Paramount": "<b>Paramountᐩ: </b>检测失败，请重试 ❗️",
  "Discovery": "<b>Discoveryᐩ: </b>检测失败，请重试 ❗️",
  "TikTok": "<b>TikTok: </b>检测失败，请重试 ❗️",
  "Bahamut": "<b>动画疯: </b>检测失败，请重试 ❗️",
  "Spotify": "<b>Spotify: </b>检测失败，请重试 ❗️"
};

const message = {
  action: "get_policy_state",
  content: $environment.params
};

;(async () => {
  testYTB();
  testDazn();
  testParam();
  testGemini();
  testClaude();
  testTikTok();
  testBahamut();
  testSpotify();

  let [{ region, status }] = await Promise.all([
    testDisneyPlus(),
    testNf(FILM_ID),
    testDiscovery(),
    testChatGPT()
  ]);

  if (status == STATUS_COMING) {
    result["Disney"] = "<b>Disneyᐩ:</b> 即将登陆 ➟ " + '⟦' + (flags.get(region?.toUpperCase()) || region) + "⟧ ⚠️";
  } else if (status == STATUS_AVAILABLE) {
    result["Disney"] = "<b>Disneyᐩ:</b> 支持 ➟ " + '⟦' + (flags.get(region?.toUpperCase()) || region) + "⟧ 🎉";
  } else if (status == STATUS_NOT_AVAILABLE) {
    result["Disney"] = "<b>Disneyᐩ:</b> 未支持 🚫 ";
  } else if (status == STATUS_TIMEOUT) {
    result["Disney"] = "<b>Disneyᐩ:</b> 检测超时 🚦 ";
  }

  $configuration.sendMessage(message).then(resolve => {
    let output = $environment.params;
    if (resolve && resolve.ret && resolve.ret[message.content]) {
      output = JSON.stringify(resolve.ret[message.content]).replace(/\"|\[|\]/g, "").replace(/,/g, " ➟ ");
    }
    renderUI(output);
  }, () => {
    renderUI($environment.params);
  });
})();

function renderUI(output) {
  let list = [
    result["Gemini"],
    result["ChatGPT"],
    result["Claude"],
    result["Netflix"],
    result["YouTube"],
    result["Disney"],
    result["Spotify"],
    result["TikTok"],
    result["Bahamut"],
    result["Dazn"],
    result["Paramount"],
    result["Discovery"]
  ];

  let content = "--------------------------------------<br/>" +
    list.join("<br/><br/>") +
    "<br/>--------------------------------------<br/>" +
    "<font color=#CD5C5C><b>节点</b>" + arrow + output + "</font>";

  content = `<p style="text-align: center; font-family: -apple-system; font-size: large; font-weight: thin">${content}</p>`;
  $done({ "title": result["title"], "htmlMessage": content });
}

// ----------------- 原有检测模块 -----------------

async function testDisneyPlus() {
  try {
    let { region, cnbl } = await Promise.race([testHomePage(), timeout(7000)]);
    let { countryCode, inSupportedLocation, accessToken } = await Promise.race([getLocationInfo(), timeout(7000)]);
    region = countryCode ?? region;
    if (inSupportedLocation === false || inSupportedLocation === 'false') {
      return { region, status: STATUS_COMING };
    } else {
      return { region, status: STATUS_AVAILABLE };
    }
  } catch (error) {
    if (error === 'Not Available') return { status: STATUS_NOT_AVAILABLE };
    if (error === 'Timeout') return { status: STATUS_TIMEOUT };
    return { status: STATUS_ERROR };
  }
}

function getLocationInfo() {
  return new Promise((resolve, reject) => {
    let opts0 = {
      url: 'https://disney.api.edge.bamgrid.com/graph/v1/device/graphql',
      method: "POST",
      opts: opts,
      headers: {
        'Accept-Language': 'en',
        "[密钥],
        'Content-Type': 'application/json',
        'User-Agent': UA,
      },
      body: JSON.stringify({
        query: 'mutation registerDevice($input: RegisterDeviceInput!) { registerDevice(registerDevice: $input) { grant { grantType assertion } } }',
        variables: {
          input: {
            applicationRuntime: 'chrome',
            attributes: {
              browserName: 'chrome',
              browserVersion: '94.0.4606',
              manufacturer: 'apple',
              model: null,
              operatingSystem: 'macintosh',
              operatingSystemVersion: '10.15.7',
              osDeviceIds: [],
            },
            deviceFamily: 'browser',
            deviceLanguage: 'en',
            deviceProfile: 'macosx',
          },
        },
      }),
    };
    $task.fetch(opts0).then(response => {
      let data = response.body;
      if (response.statusCode !== 200) {
        reject('Not Available');
      } else {
        let {
          token: { accessToken },
          session: {
            inSupportedLocation,
            location: { countryCode },
          },
        } = JSON.parse(data)?.extensions?.sdk || { token: {}, session: { location: {} } };
        resolve({ inSupportedLocation, countryCode, accessToken });
      }
    }, () => reject('Error'));
  });
}

function testHomePage() {
  return new Promise((resolve, reject) => {
    let opts0 = {
      url: 'https://www.disneyplus.com/',
      opts: opts,
      headers: {
        'Accept-Language': 'en',
        'User-Agent': UA,
      },
    };
    $task.fetch(opts0).then(response => {
      let data = response.body;
      if (response.statusCode !== 200 || data.indexOf('not available in your region') !== -1) {
        reject('Not Available');
      } else {
        let match = data.match(/Region: ([A-Za-z]{2})[\s\S]*?CNBL: ([12])/);
        if (!match) {
          resolve({ region: '', cnbl: '' });
        } else {
          resolve({ region: match[1], cnbl: match[2] });
        }
      }
    }, () => reject('Error'));
  });
}

function timeout(delay = 5000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject('Timeout'), delay);
  });
}

function testNf(filmId) {
  return new Promise(resolve => {
    let option = {
      url: BASE_URL + filmId,
      opts: opts,
      timeout: 5200,
      headers: {
        'User-Agent': UA,
      },
    };
    $task.fetch(option).then(response => {
      if (response.statusCode === 404) {
        result["Netflix"] = "<b>Netflix: </b>支持自制剧集 ⚠️";
      } else if (response.statusCode === 403) {
        result["Netflix"] = "<b>Netflix: </b>未支持 🚫";
      } else if (response.statusCode === 200) {
        let url = response.headers['X-Originating-URL'] || response.headers['x-originating-url'] || '';
        let region = url.split('/')[3] || '';
        region = region.split('-')[0];
        if (region == 'title' || !region) region = 'us';
        let flag = flags.get(region.toUpperCase()) || region;
        result["Netflix"] = "<b>Netflix: </b>完整支持" + arrow + "⟦" + flag + "⟧ 🎉";
      } else {
        result["Netflix"] = "<b>Netflix: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["Netflix"] = "<b>Netflix: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testYTB() {
  let option = {
    url: BASE_URL_YTB,
    opts: opts,
    timeout: 3500,
    headers: { 'User-Agent': UA },
  };
  $task.fetch(option).then(response => {
    let data = response.body || '';
    if (response.statusCode !== 200) {
      result["YouTube"] = "<b>YouTube Premium: </b>检测失败 ❗️";
    } else if (data.indexOf('Premium is not available in your country') !== -1) {
      result["YouTube"] = "<b>YouTube Premium: </b>未支持 🚫";
    } else {
      let region = '';
      let re = new RegExp('"GL":"(.*?)"', 'gm');
      let ret = re.exec(data);
      if (ret != null && ret.length === 2) {
        region = ret[1];
      } else if (data.indexOf('www.google.cn') !== -1) {
        region = 'CN';
      } else {
        region = 'US';
      }
      let flag = flags.get(region.toUpperCase()) || region;
      result["YouTube"] = "<b>YouTube Premium: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
    }
  }, () => {
    result["YouTube"] = "<b>YouTube Premium: </b>检测超时 🚦";
  });
}

function testDazn() {
  const extra = `{
    "LandingPageKey":"generic",
    "Platform":"web",
    "PlatformAttributes":{},
    "Manufacturer":"",
    "PromoCode":"",
    "Version":"2"
  }`;
  let option = {
    url: BASE_URL_Dazn,
    method: "POST",
    opts: opts,
    timeout: 3000,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.87 Safari/537.36',
      "Content-Type": "application/json"
    },
    body: extra
  };
  $task.fetch(option).then(response => {
    let data = response.body || '';
    if (response.statusCode == 200) {
      let re = new RegExp('"GeolocatedCountry":"(.*?)"', 'gm');
      let ret = re.exec(data);
      if (ret != null && ret.length === 2) {
        let region = ret[1];
        let flag = flags.get(region.toUpperCase()) || region;
        result["Dazn"] = "<b>Dazn: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
      } else {
        result["Dazn"] = "<b>Dazn: </b>未支持 🚫";
      }
    } else {
      result["Dazn"] = "<b>Dazn: </b>未支持 🚫";
    }
  }, () => {
    result["Dazn"] = "<b>Dazn: </b>检测超时 🚦";
  });
}

function testParam() {
  let option = {
    url: BASE_URL_Param,
    opts: opts1,
    timeout: 3000,
    headers: { 'User-Agent': UA },
  };
  $task.fetch(option).then(response => {
    if (response.statusCode == 200) {
      result["Paramount"] = "<b>Paramountᐩ: </b>支持 🎉";
    } else if (response.statusCode == 302) {
      result["Paramount"] = "<b>Paramountᐩ: </b>未支持 🚫";
    } else {
      result["Paramount"] = "<b>Paramountᐩ: </b>未支持 🚫";
    }
  }, () => {
    result["Paramount"] = "<b>Paramountᐩ: </b>检测超时 🚦";
  });
}

function testDiscovery() {
  return new Promise(resolve => {
    let option = {
      url: [密钥],
      opts: opts1,
      timeout: 3000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.87 Safari/537.36'
      },
      verify: false
    };
    $task.fetch(option).then(response => {
      if (response.statusCode == 200) {
        try {
          let data = JSON.parse(response.body);
          let token = data["data"]["attributes"]["token"];
          let option1 = {
            url: BASE_URL_Discovery,
            opts: opts1,
            timeout: 3000,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.87 Safari/537.36',
              "Cookie": `st=${token};`,
            },
            ciphers: "DEFAULT@SECLEVEL=1",
            verify: false
          };
          $task.fetch(option1).then(resp2 => {
            if (resp2.statusCode == 200) {
              let d2 = JSON.parse(resp2.body);
              let locationd = d2["data"]["attributes"]["currentLocationTerritory"];
              if (locationd == "us") {
                result["Discovery"] = "<b>Discoveryᐩ: </b>支持 🎉";
              } else {
                result["Discovery"] = "<b>Discoveryᐩ: </b>未支持 🚫";
              }
            } else {
              result["Discovery"] = "<b>Discoveryᐩ: </b>未支持 🚫";
            }
            resolve();
          }, () => {
            result["Discovery"] = "<b>Discoveryᐩ: </b>检测超时 🚦";
            resolve();
          });
        } catch (e) {
          result["Discovery"] = "<b>Discoveryᐩ: </b>未支持 🚫";
          resolve();
        }
      } else {
        result["Discovery"] = "<b>Discoveryᐩ: </b>未支持 🚫";
        resolve();
      }
    }, () => {
      result["Discovery"] = "<b>Discoveryᐩ: </b>检测超时 🚦";
      resolve();
    });
  });
}

const support_countryCodes = ["T1","XX","AL","DZ","AD","AO","AG","AR","AM","AU","AT","AZ","BS","BD","BB","BE","BZ","BJ","BT","BA","BW","BR","BG","BF","CV","CA","CL","CO","KM","CR","HR","CY","DK","DJ","DM","DO","EC","SV","EE","FJ","FI","FR","GA","GM","GE","DE","GH","GR","GD","GT","GN","GW","GY","HT","HN","HU","IS","IN","ID","IQ","IE","IL","IT","JM","JP","JO","KZ","KE","KI","KW","KG","LV","LB","LS","LR","LI","LT","LU","MG","MW","MY","MV","ML","MT","MH","MR","MU","MX","MC","MN","ME","MA","MZ","MM","NA","NR","NP","NL","NZ","NI","NE","NG","MK","NO","OM","PK","PW","PA","PG","PE","PH","PL","PT","QA","RO","RW","KN","LC","VC","WS","SM","ST","SN","RS","SC","SL","SG","SK","SI","SB","ZA","ES","LK","SR","SE","CH","TH","TG","TO","TT","TN","TR","TV","UG","AE","US","UY","VU","ZM","BO","BN","CG","CZ","VA","FM","MD","PS","KR","TW","TZ","TL","GB"];

function testChatGPT() {
  return new Promise(resolve => {
    let option = {
      url: Region_URL_GPT,
      opts: opts1,
      timeout: 3500,
      headers: { 'User-Agent': UA }
    };
    $task.fetch(option).then(response => {
      let body = response.body || '';
      if (response.statusCode === 200 && body.includes("loc=")) {
        let region = body.split("loc=")[1].split("\n")[0];
        let flag = flags.get(region.toUpperCase()) || region;
        if (support_countryCodes.indexOf(region) != -1) {
          result["ChatGPT"] = "<b>ChatGPT: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
        } else {
          result["ChatGPT"] = "<b>ChatGPT: </b>未支持 ⟦" + flag + "⟧ 🚫";
        }
      } else {
        result["ChatGPT"] = "<b>ChatGPT: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["ChatGPT"] = "<b>ChatGPT: </b>检测超时 🚦";
      resolve();
    });
  });
}

// ----------------- 新增增强模块 -----------------

// 1. Google Gemini
function testGemini() {
  let option = {
    url: BASE_URL_GEMINI,
    opts: opts,
    timeout: 4000,
    headers: { 'User-Agent': UA }
  };
  $task.fetch(option).then(resp => {
    let body = resp.body || '';
    if (resp.statusCode === 200) {
      if (body.includes("is not supported in your country") || body.includes("unsupported_country")) {
        result["Gemini"] = "<b>Google Gemini: </b>未支持 🚫";
      } else {
        result["Gemini"] = "<b>Google Gemini: </b>支持 🎉";
      }
    } else if (resp.statusCode === 403 || resp.statusCode === 451) {
      result["Gemini"] = "<b>Google Gemini: </b>未支持 (区域受限) 🚫";
    } else {
      result["Gemini"] = `<b>Google Gemini: </b>异常 (${resp.statusCode}) ⚠️`;
    }
  }, () => {
    result["Gemini"] = "<b>Google Gemini: </b>检测超时 🚦";
  });
}

// 2. Claude AI
function testClaude() {
  let option = {
    url: BASE_URL_CLAUDE,
    opts: opts,
    timeout: 4000,
    headers: { 'User-Agent': UA }
  };
  $task.fetch(option).then(resp => {
    if (resp.statusCode === 200) {
      result["Claude"] = "<b>Claude AI: </b>支持 🎉";
    } else if (resp.statusCode === 403 || resp.statusCode === 451) {
      result["Claude"] = "<b>Claude AI: </b>未支持 🚫";
    } else {
      result["Claude"] = `<b>Claude AI: </b>未支持 (${resp.statusCode}) 🚫`;
    }
  }, () => {
    result["Claude"] = "<b>Claude AI: </b>检测超时 🚦";
  });
}

// 3. TikTok
function testTikTok() {
  let option = {
    url: BASE_URL_TIKTOK,
    opts: opts,
    timeout: 3500,
    headers: { 'User-Agent': UA }
  };
  $task.fetch(option).then(resp => {
    if (resp.statusCode === 200) {
      let body = resp.body || '';
      let reg = (body.match(/"region":"([A-Z]{2})"/) || [])[1] || '';
      let flag = flags.get(reg) || reg;
      if (flag) {
        result["TikTok"] = "<b>TikTok: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
      } else {
        result["TikTok"] = "<b>TikTok: </b>支持 🎉";
      }
    } else if (resp.statusCode === 403 || resp.statusCode === 451) {
      result["TikTok"] = "<b>TikTok: </b>未支持 🚫";
    } else {
      result["TikTok"] = "<b>TikTok: </b>检测失败 ❗️";
    }
  }, () => {
    result["TikTok"] = "<b>TikTok: </b>检测超时 🚦";
  });
}

// 4. 台湾巴哈姆特动画疯
function testBahamut() {
  let option = {
    url: BASE_URL_BAHAMUT,
    opts: opts,
    timeout: 3500,
    headers: { 'User-Agent': UA }
  };
  $task.fetch(option).then(resp => {
    if (resp.statusCode === 200) {
      try {
        let data = JSON.parse(resp.body);
        if (data.error === 0 || data.token) {
          result["Bahamut"] = "<b>动画疯: </b>支持 ⟦🇹🇼⟧ 🎉";
        } else {
          result["Bahamut"] = "<b>动画疯: </b>未支持 🚫";
        }
      } catch (e) {
        result["Bahamut"] = "<b>动画疯: </b>支持 ⟦🇹🇼⟧ 🎉";
      }
    } else {
      result["Bahamut"] = "<b>动画疯: </b>未支持 🚫";
    }
  }, () => {
    result["Bahamut"] = "<b>动画疯: </b>检测超时 🚦";
  });
}

// 5. Spotify 注册/区域
function testSpotify() {
  let option = {
    url: BASE_URL_SPOTIFY,
    opts: opts,
    timeout: 3500,
    headers: { 'User-Agent': UA }
  };
  $task.fetch(option).then(resp => {
    if (resp.statusCode === 200 || resp.statusCode === 400) {
      try {
        let data = JSON.parse(resp.body);
        let country = data.country || '';
        let flag = flags.get(country.toUpperCase()) || country;
        if (country) {
          result["Spotify"] = "<b>Spotify: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
        } else {
          result["Spotify"] = "<b>Spotify: </b>支持 🎉";
        }
      } catch (e) {
        result["Spotify"] = "<b>Spotify: </b>支持 🎉";
      }
    } else {
      result["Spotify"] = "<b>Spotify: </b>未支持 🚫";
    }
  }, () => {
    result["Spotify"] = "<b>Spotify: </b>检测超时 🚦";
  });
}
