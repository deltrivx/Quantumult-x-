
const BASE_URL = "https://www.netflix.com/title/";
const BASE_URL_YTB = "https://www.youtube.com/premium";
const BASE_URL_DISNEY = "https://www.disneyplus.com";
const BASE_URL_Dazn = "https://startup.core.indazn.com/misl/v5/Startup";
const BASE_URL_Param = "https://www.paramountplus.com/";
const FILM_ID = 81280792;
const BASE_URL_Discovery_Token = "https://us1-prod-direct.discoveryplus.com/token?deviceId=d1a4a5d25212400d1e6985984604d740&realm=go&shortlived=true";
const BASE_URL_Discovery = "https://us1-prod-direct.discoveryplus.com/users/me";
const BASE_URL_GPT = "https://chat.openai.com/cdn-cgi/trace";
const BASE_URL_GEMINI = "https://gemini.google.com/";
const BASE_URL_CLAUDE = "https://claude.ai/login";
const BASE_URL_TIKTOK = "https://www.tiktok.com/";
const BASE_URL_BAHAMUT = "https://ani.gamer.com.tw/ajax/token.php?adID=89003&sn=14667";
const BASE_URL_SPOTIFY = "https://spclient.wg.spotify.com/signup/public/v1/account";

const arrow = " ➟ ";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

var opts = { policy: typeof $environment !== "undefined" ? $environment.params : undefined };
var opts1 = { policy: typeof $environment !== "undefined" ? $environment.params : undefined, redirection: false };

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

function getFlag(code) {
  if (!code) return "";
  let c = code.toUpperCase();
  return flags.get(c) || c;
}

let result = {
  "title": "    📺  流媒体 & AI 服务查询",
  "Gemini": "<b>Google Gemini: </b>检测超时 🚦",
  "ChatGPT": "<b>ChatGPT: </b>检测超时 🚦",
  "Claude": "<b>Claude AI: </b>检测超时 🚦",
  "Netflix": "<b>Netflix: </b>检测超时 🚦",
  "YouTube": "<b>YouTube Premium: </b>检测超时 🚦",
  "Disney": "<b>Disneyᐩ: </b>检测超时 🚦",
  "Spotify": "<b>Spotify: </b>检测超时 🚦",
  "TikTok": "<b>TikTok: </b>检测超时 🚦",
  "Bahamut": "<b>动画疯: </b>检测超时 🚦",
  "Dazn": "<b>Dazn: </b>检测超时 🚦",
  "Paramount": "<b>Paramountᐩ: </b>检测超时 🚦",
  "Discovery": "<b>Discoveryᐩ: </b>检测超时 🚦"
};

;(async () => {
  try {
    await Promise.all([
      testGemini(),
      testChatGPT(),
      testClaude(),
      testNf(),
      testYTB(),
      testDisneyPlus(),
      testSpotify(),
      testTikTok(),
      testBahamut(),
      testDazn(),
      testParam(),
      testDiscovery()
    ]);
  } catch (e) {
    console.log("Global test error: " + e);
  }

  let nodeParam = typeof $environment !== "undefined" ? $environment.params : "Default";
  let output = nodeParam;

  try {
    if (typeof $configuration !== "undefined" && $configuration.sendMessage) {
      let resolve = await $configuration.sendMessage({ action: "get_policy_state", content: nodeParam });
      if (resolve && resolve.ret && resolve.ret[nodeParam]) {
        output = JSON.stringify(resolve.ret[nodeParam]).replace(/\"|\[|\]/g, "").replace(/,/g, " ➟ ");
      }
    }
  } catch (e) {
    console.log("SendMessage error: " + e);
  }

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

  content = "<p style=\"text-align: center; font-family: -apple-system; font-size: large; font-weight: thin\">" + content + "</p>";
  $done({ "title": result["title"], "htmlMessage": content });
})();

function testGemini() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_GEMINI,
      opts: opts,
      timeout: 3800,
      headers: { "User-Agent": UA }
    }).then(resp => {
      let body = (resp && resp.body) ? resp.body : "";
      if (resp && resp.statusCode === 200) {
        if (body.includes("is not supported in your country") || body.includes("unsupported_country")) {
          result["Gemini"] = "<b>Google Gemini: </b>未支持 🚫";
        } else {
          result["Gemini"] = "<b>Google Gemini: </b>支持 🎉";
        }
      } else if (resp && (resp.statusCode === 403 || resp.statusCode === 451)) {
        result["Gemini"] = "<b>Google Gemini: </b>未支持 (区域受限) 🚫";
      } else {
        result["Gemini"] = "<b>Google Gemini: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["Gemini"] = "<b>Google Gemini: </b>检测超时 🚦";
      resolve();
    });
  });
}

const support_countryCodes = ["T1","XX","AL","DZ","AD","AO","AG","AR","AM","AU","AT","AZ","BS","BD","BB","BE","BZ","BJ","BT","BA","BW","BR","BG","BF","CV","CA","CL","CO","KM","CR","HR","CY","DK","DJ","DM","DO","EC","SV","EE","FJ","FI","FR","GA","GM","GE","DE","GH","GR","GD","GT","GN","GW","GY","HT","HN","HU","IS","IN","ID","IQ","IE","IL","IT","JM","JP","JO","KZ","KE","KI","KW","KG","LV","LB","LS","LR","LI","LT","LU","MG","MW","MY","MV","ML","MT","MH","MR","MU","MX","MC","MN","ME","MA","MZ","MM","NA","NR","NP","NL","NZ","NI","NE","NG","MK","NO","OM","PK","PW","PA","PG","PE","PH","PL","PT","QA","RO","RW","KN","LC","VC","WS","SM","ST","SN","RS","SC","SL","SG","SK","SI","SB","ZA","ES","LK","SR","SE","CH","TH","TG","TO","TT","TN","TR","TV","UG","AE","US","UY","VU","ZM","BO","BN","CG","CZ","VA","FM","MD","PS","KR","TW","TZ","TL","GB"];

function testChatGPT() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_GPT,
      opts: opts1,
      timeout: 3500,
      headers: { "User-Agent": UA }
    }).then(response => {
      let body = (response && response.body) ? response.body : "";
      if (response && response.statusCode === 200 && body.includes("loc=")) {
        let region = body.split("loc=")[1].split("\n")[0].trim();
        let flag = getFlag(region);
        if (support_countryCodes.indexOf(region) !== -1) {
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

function testClaude() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_CLAUDE,
      opts: opts,
      timeout: 3500,
      headers: { "User-Agent": UA }
    }).then(resp => {
      if (resp && resp.statusCode === 200) {
        result["Claude"] = "<b>Claude AI: </b>支持 🎉";
      } else if (resp && (resp.statusCode === 403 || resp.statusCode === 451)) {
        result["Claude"] = "<b>Claude AI: </b>未支持 🚫";
      } else {
        result["Claude"] = "<b>Claude AI: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["Claude"] = "<b>Claude AI: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testNf() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL + FILM_ID,
      opts: opts,
      timeout: 4500,
      headers: { "User-Agent": UA }
    }).then(response => {
      if (response && response.statusCode === 404) {
        result["Netflix"] = "<b>Netflix: </b>支持自制剧集 ⚠️";
      } else if (response && response.statusCode === 403) {
        result["Netflix"] = "<b>Netflix: </b>未支持 🚫";
      } else if (response && response.statusCode === 200) {
        let headers = response.headers || {};
        let url = headers["X-Originating-URL"] || headers["x-originating-url"] || "";
        let region = url.split("/")[3] || "";
        region = region.split("-")[0];
        if (region === "title" || !region) region = "us";
        let flag = getFlag(region);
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
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_YTB,
      opts: opts,
      timeout: 3500,
      headers: { "User-Agent": UA }
    }).then(response => {
      let data = (response && response.body) ? response.body : "";
      if (!response || response.statusCode !== 200) {
        result["YouTube"] = "<b>YouTube Premium: </b>未支持 🚫";
      } else if (data.indexOf("Premium is not available in your country") !== -1) {
        result["YouTube"] = "<b>YouTube Premium: </b>未支持 🚫";
      } else {
        let region = "";
        let re = new RegExp('"GL":"(.*?)"', "gm");
        let ret = re.exec(data);
        if (ret != null && ret.length === 2) {
          region = ret[1];
        } else if (data.indexOf("www.google.cn") !== -1) {
          region = "CN";
        } else {
          region = "US";
        }
        let flag = getFlag(region);
        result["YouTube"] = "<b>YouTube Premium: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
      }
      resolve();
    }, () => {
      result["YouTube"] = "<b>YouTube Premium: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testDisneyPlus() {
  return new Promise(resolve => {
    $task.fetch({
      url: "https://www.disneyplus.com/",
      opts: opts,
      timeout: 4500,
      headers: { "Accept-Language": "en", "User-Agent": UA }
    }).then(response => {
      let data = (response && response.body) ? response.body : "";
      if (!response || response.statusCode !== 200 || data.indexOf("not available in your region") !== -1) {
        result["Disney"] = "<b>Disneyᐩ: </b>未支持 🚫";
      } else {
        let match = data.match(/Region: ([A-Za-z]{2})/);
        let region = match ? match[1] : "";
        let flag = getFlag(region);
        result["Disney"] = "<b>Disneyᐩ: </b>支持 " + arrow + "⟦" + (flag || "全球") + "⟧ 🎉";
      }
      resolve();
    }, () => {
      result["Disney"] = "<b>Disneyᐩ: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testSpotify() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_SPOTIFY,
      opts: opts,
      timeout: 3500,
      headers: { "User-Agent": UA }
    }).then(resp => {
      if (resp && (resp.statusCode === 200 || resp.statusCode === 400)) {
        try {
          let data = JSON.parse(resp.body);
          let country = data.country || "";
          let flag = getFlag(country);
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
      resolve();
    }, () => {
      result["Spotify"] = "<b>Spotify: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testTikTok() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_TIKTOK,
      opts: opts,
      timeout: 3500,
      headers: { "User-Agent": UA }
    }).then(resp => {
      if (resp && resp.statusCode === 200) {
        let body = resp.body || "";
        let reg = (body.match(/"region":"([A-Z]{2})"/) || [])[1] || "";
        let flag = getFlag(reg);
        if (flag) {
          result["TikTok"] = "<b>TikTok: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
        } else {
          result["TikTok"] = "<b>TikTok: </b>支持 🎉";
        }
      } else if (resp && (resp.statusCode === 403 || resp.statusCode === 451)) {
        result["TikTok"] = "<b>TikTok: </b>未支持 🚫";
      } else {
        result["TikTok"] = "<b>TikTok: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["TikTok"] = "<b>TikTok: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testBahamut() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_BAHAMUT,
      opts: opts,
      timeout: 3500,
      headers: { "User-Agent": UA }
    }).then(resp => {
      if (resp && resp.statusCode === 200) {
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
      resolve();
    }, () => {
      result["Bahamut"] = "<b>动画疯: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testDazn() {
  return new Promise(resolve => {
    const extra = JSON.stringify({
      "LandingPageKey": "generic",
      "Platform": "web",
      "PlatformAttributes": {},
      "Manufacturer": "",
      "PromoCode": "",
      "Version": "2"
    });
    $task.fetch({
      url: BASE_URL_Dazn,
      method: "POST",
      opts: opts,
      timeout: 3000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.87 Safari/537.36",
        "Content-Type": "application/json"
      },
      body: extra
    }).then(response => {
      let data = (response && response.body) ? response.body : "";
      if (response && response.statusCode === 200) {
        let re = new RegExp('"GeolocatedCountry":"(.*?)"', "gm");
        let ret = re.exec(data);
        if (ret != null && ret.length === 2) {
          let region = ret[1];
          let flag = getFlag(region);
          result["Dazn"] = "<b>Dazn: </b>支持 " + arrow + "⟦" + flag + "⟧ 🎉";
        } else {
          result["Dazn"] = "<b>Dazn: </b>未支持 🚫";
        }
      } else {
        result["Dazn"] = "<b>Dazn: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["Dazn"] = "<b>Dazn: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testParam() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_Param,
      opts: opts1,
      timeout: 3000,
      headers: { "User-Agent": UA }
    }).then(response => {
      if (response && response.statusCode === 200) {
        result["Paramount"] = "<b>Paramountᐩ: </b>支持 🎉";
      } else if (response && response.statusCode === 302) {
        result["Paramount"] = "<b>Paramountᐩ: </b>未支持 🚫";
      } else {
        result["Paramount"] = "<b>Paramountᐩ: </b>未支持 🚫";
      }
      resolve();
    }, () => {
      result["Paramount"] = "<b>Paramountᐩ: </b>检测超时 🚦";
      resolve();
    });
  });
}

function testDiscovery() {
  return new Promise(resolve => {
    $task.fetch({
      url: BASE_URL_Discovery_Token,
      opts: opts1,
      timeout: 3000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.87 Safari/537.36"
      },
      verify: false
    }).then(response => {
      if (response && response.statusCode === 200) {
        try {
          let data = JSON.parse(response.body);
          let token = data.data.attributes.token;
          $task.fetch({
            url: BASE_URL_Discovery,
            opts: opts1,
            timeout: 3000,
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.87 Safari/537.36",
              "Cookie": "st=" + token + ";"
            },
            ciphers: "DEFAULT@SECLEVEL=1",
            verify: false
          }).then(resp2 => {
            if (resp2 && resp2.statusCode === 200) {
              let d2 = JSON.parse(resp2.body);
              let locationd = d2.data.attributes.currentLocationTerritory;
              if (locationd === "us") {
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
