var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// server/grade65.ts
function handicap65(raw) {
  let s = raw.normalize("NFKC").replace(/\s/g, "").replace(/[−–]/g, "-"), parts = s.split("/");
  if (parts.length > 2 || parts.some((x) => !/^[-+]?\d+(?:\.\d+)?$/.test(x))) return null;
  let a = Number(parts[0]);
  if (!Number.isSafeInteger(4 * a)) return null;
  if (parts.length === 1) return a;
  let b = Number(!/^[+-]/.test(parts[1]) && s.startsWith("-") ? "-" + parts[1] : parts[1]);
  return !Number.isInteger(2 * a) || Math.abs(b - a) !== 0.5 ? null : (a + b) / 2;
}
function grade65(margin, line) {
  if (!Number.isSafeInteger(margin) || !Number.isSafeInteger(line * 4)) throw Error("\u975E\u6CD5\u6578\u503C");
  let n = Math.sign(margin * 2 + Math.floor(line * 2)) + Math.sign(margin * 2 + Math.ceil(line * 2));
  return ["lose", "half_lose", "push", "half_win", "win"][n + 2];
}
var init_grade65 = __esm({
  "server/grade65.ts"() {
    "use strict";
  }
});

// server/solo60.ts
function privateTerms60(value) {
  let s = value.normalize("NFKC").replace(/[−–﹣]/g, "-").replace(/[\s\u200b-\u200f\ufeff]/g, ""), n = "(?:\\d+(?:\\.\\d+)?|[\u96F6\u4E00\u4E8C\u5169\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341\u534A]+)";
  return [
    /(?:^|[^\d])[+-]\d|(?:讓分?|受讓|大分|小分|盤口|大小球|大小分|賠率|水位)[:為是達]?[+-]?\d/,
    /(?:受讓|讓分?|大分|小分|盤口)(?:平手|平半|半一|球半|[零一二兩三四五六七八九十半]+[球分])/,
    new RegExp("(?:\u6DE8\u52DD|\u6DE8\u8CA0|\u8D0F|\u8F38|\u52DD\u51FA|\u843D\u6557|\u9818\u5148|\u843D\u5F8C)(?:\u4E86|\u8DB3|\u8D85\u904E|\u81F3\u5C11|\u4E0D\u5230|\u525B\u597D)?" + n + "(?:\u7403|\u5206)?(?:\u4EE5\u4E0A|\u4EE5\u4E0B|\u4EE5\u5167|\u624D|\u5C31|\u53EF|\u7B97|\u9000|\u8D70|\u5168|\u534A|\u904E\u76E4)"),
    new RegExp(n + "(?:\u7403|\u5206)?(?:\u4EE5\u4E0A|\u4EE5\u4E0B|\u4EE5\u5167|\u5DEE)?(?:\u624D|\u5C31|\u53EF|\u7B97|\u5373|\u6703|\u80FD|\u4E5F|\u8981|\u662F){0,4}(?:\u9000\u672C|\u9000\u56DE|\u904E\u76E4|\u8D70\u6C34|\u5168\u6536|\u5168\u8D0F|\u5168\u8F38|\u8D0F\u534A|\u8F38\u534A|\u7B97\u8D0F|\u7B97\u8F38)"),
    new RegExp("(?:\u53D7\u8B93|\u8B93\u5206?|\u5927\u5206|\u5C0F\u5206|\u5927\u5C0F\u7403|\u76E4\u53E3)[:\u70BA\u662F\u9054]?(?:\u5E73\u624B|\u5E73\u534A|\u534A\u4E00|\u7403\u534A|\u534A\u7403|\u4E00\u7403|\u5169\u7403|\u4E09\u7403)"),
    new RegExp("(?:\u8D0F|\u8F38|\u6DE8\u52DD|\u6DE8\u8CA0)" + n + "(?:\u7403|\u5206)?[^\u3002\uFF01\uFF1F]{0,8}(?:\u624D\u7B97|\u9000\u56DE|\u9000\u6B3E|\u9000\u9084|\u8D70\u76E4|\u9000\u9322|\u904E\u76E4|\u7B97\u904E|\u7B97\u8F38|\u7B97\u8D0F)"),
    /(?:退本金|退回本金|輸半|贏半|走水|全收|全輸|全贏|過盤條件|後台私用|原稿盤口比較)/
  ].some((re) => re.test(s));
}
var init_solo60 = __esm({
  "server/solo60.ts"() {
    "use strict";
  }
});

// server/access48.ts
import { TRPCError } from "@trpc/server";
import { z as z2 } from "zod";
function reject48(message) {
  throw new TRPCError({ code: "BAD_REQUEST", message });
}
function validate57(row2, op = "\u65B0\u589E") {
  let { format57, headline57, body57, direction57 = "", awayTeam, homeTeam } = row2;
  if (!format57) {
    (headline57 != null || body57 != null || direction57) && reject48("\u8ACB\u9078\u64C7\u6587\u7AE0\u985E\u578B");
    return;
  }
  (!row2.edition48 || !headline57?.trim() || !body57?.trim() || Buffer.byteLength(body57) > 65535) && reject48("\u8ACB\u6838\u5C0D\u516C\u958B\u6A19\u984C\u53CA\u5167\u6587");
  let choices = ["\u5927\u5206", "\u5C0F\u5206", ...[awayTeam, homeTeam].flatMap((t2) => [t2 + "\u53D7\u8B93", t2 + "\u8B93\u5206"])];
  (format57 === "long" ? direction57 : format57 !== "short" && format57 !== "solo" || !choices.includes(direction57 || "")) && reject48("\u8ACB\u6838\u5C0D\u516C\u958B\u65B9\u5411"), format57 === "solo" && ((row2.edition48 !== "daily" || !row2.analysis?.trim() || !row2.pickDirection?.trim() || !row2.market48?.trim() || !/[0-9]/.test(row2.market48)) && reject48("\u8ACB\u586B\u5165\u9010\u5B57\u539F\u7A3F\u3001\u5167\u90E8\u65B9\u5411\u548C\u7CBE\u78BA\u76E4\u53E3"), (handicap65(row2.market48) === null || !["spread", "total"].includes(row2.pickType || "spread")) && reject48("\u8ACB\u6838\u5C0D\u8B93\u5206\u6216\u5927\u5C0F\u5206\u7684\u7CBE\u78BA\u76E4\u53E3"));
  let internal = normalize48(row2.pickDirection || ""), label = normalize48(direction57 || ""), side = label.match(/(受讓|讓分)$/)?.[0], team = side ? label.slice(0, -side.length) : "", shortName = side && internal.endsWith(side) ? internal.slice(0, -side.length) : internal, plain = format57 !== "long" && !!internal && (internal === label || !!side && !!shortName && team.endsWith(shortName) && /[^\d.+−-]/.test(shortName) && !/(受讓|讓分|大分|小分)$/.test(shortName)), norm2 = (s) => normalize48(s).replace(/[−–—﹣]/g, "-").replace(/[․﹒]/g, "."), line = norm2(row2.market48 || "").replace(/^[+-]/, ""), odds = norm2(row2.odds48 || "");
  for (let [field, value] of [["\u516C\u958B\u6A19\u984C", headline57], ["\u516C\u958B\u5167\u6587", body57]]) {
    for (let [i, part] of Array.from(value.split(/\r?\n/).entries())) {
      let text2 = norm2(part), deny = (rule, pos) => reject48("\u516C\u958B\u6587\u7AE0\u4E0D\u53EF\u542B\u7CBE\u78BA\u63A8\u85A6\u6216\u8CE0\u7387\uFF5C" + op + " v65\uFF5C" + field + " \u7B2C" + (i + 1) + "\u884C " + (pos + 1) + "\u5B57\uFF08\u6B63\u898F\u5316\uFF09\uFF5C" + rule + "\uFF5C" + text2.slice(Math.max(0, pos - 4), pos + 9).replace(/[0-9.+/-]/g, "\uFF0A")), sign = text2.search(/(?:\+|(?<!\d)-)\d|(?:受讓|讓分?|大分|小分|盤口|賠率|水位|大小球|大小分)[:為是達=約@,、]*[+-]?\d(?![0-9]*人)|@\d+\.\d+/);
      sign >= 0 && deny("\u6578\u5B57\u76E4\u53E3\u6216\u50F9\u683C", sign), format57 === "solo" && privateTerms60(part) && deny("\u7D50\u7B97\u689D\u4EF6", Math.max(0, text2.search(/贏|輸|退|讓|盤/))), !plain && internal && text2.includes(internal) && deny("\u5167\u90E8\u65B9\u5411", text2.indexOf(internal));
      for (let item of [line, odds].filter(Boolean)) {
        if (!/^\d+(?:\.\d+)?$/.test(item)) {
          text2.includes(item) && deny("\u79C1\u7528\u539F\u503C", text2.indexOf(item));
          continue;
        }
        let re = new RegExp("(?<![0-9.])" + item.replace(".", "\\.") + "(?![0-9.])", "g");
        for (let match of Array.from(text2.matchAll(re))) {
          let n = match.index, after = text2.slice(n + item.length), before = text2.slice(0, n);
          /^(?:人|歲|號|分鐘|秒|籃板|助攻|%|次|投|中|場|個|節)/.test(after) || /(?:場均|平均|上場|命中率|得分|籃板|助攻|效率|每場|正負值)$/.test(before) || (item.includes(".") || /(?:^|[。！？])$/.test(before) && /^[球分]?(?:$|[。！？])/.test(after)) && deny("\u79C1\u7528\u6578\u503C", n);
        }
      }
    }
    let cross = norm2(value).search(/(?:受讓|讓分|大分|小分|賠率|盤口)[:為是=]*[+-]?\d(?!\d*人)|[+](?=\d)|(?<!\d)-\d/);
    cross >= 0 && value.includes(`
`) && reject48("\u516C\u958B\u6587\u7AE0\u4E0D\u53EF\u542B\u7CBE\u78BA\u63A8\u85A6\u6216\u8CE0\u7387\uFF5C" + op + " v65\uFF5C" + field + " \u8DE8\u884C\u6578\u5B57\u76E4\u53E3 \u7B2C" + (cross + 1) + "\u5B57\uFF08\u6B63\u898F\u5316\uFF09");
  }
  row2.edition48 === "member" && row2.analysis && normalize48(row2.analysis) === normalize48(body57) && reject48("\u6703\u54E1\u539F\u7A3F\u4E0D\u53EF\u4F5C\u70BA\u516C\u958B\u6587\u7AE0");
}
function check48(row2, op = "\u65B0\u589E") {
  let { analysis, preview48, gameDate, gameTime, homeTeam, awayTeam } = row2;
  if ((!z2.string().date().safeParse(gameDate).success || !gameTime || !/^([01]\d|2[0-3]):[0-5]\d$/.test(gameTime)) && reject48("\u8ACB\u6838\u5C0D\u53F0\u7063\u65E5\u671F\u53CA\u6642\u9593"), (!normalize48(homeTeam) || !normalize48(awayTeam) || normalize48(homeTeam) === normalize48(awayTeam)) && reject48("\u8ACB\u6838\u5C0D\u4E3B\u5BA2\u968A"), validate57(row2, op), row2.format57) {
    (!!row2.pickDirection.trim() != !!row2.market48?.trim() || Buffer.byteLength(analysis) > 65535) && reject48("\u5167\u90E8\u65B9\u5411\u8207\u76E4\u53E3\u8ACB\u6210\u5C0D\u586B\u5BEB\u6216\u540C\u6642\u7559\u7A7A");
    return;
  }
  [row2.title48, row2.market48, row2.pickDirection, analysis].every((v) => v && normalize48(v)) || reject48("\u8ACB\u586B\u539F\u7A3F\u6A19\u984C\u3001\u65B9\u5411\u3001\u76E4\u53E3\u8207\u6B63\u6587"), (Buffer.byteLength(analysis) > 65535 || Buffer.byteLength(preview48 || "") > 65535) && reject48("\u8D85\u51FA\u539F\u6587\u5132\u5B58\u5BB9\u91CF"), (!preview48?.trim() || normalize48(preview48) === normalize48(analysis)) && reject48("\u8ACB\u55AE\u7368\u9078\u53D6\u5B89\u5168\u7684\u539F\u6587\u6BB5\u843D\uFF0C\u4FDD\u7559\u672A\u516C\u958B\u7D50\u8AD6");
  let original = analysis.split(/\r?\n/), i = 0;
  for (let line of preview48.split(/\r?\n/))
    line.trim() && (i = original.indexOf(line, i), i < 0 && reject48("\u516C\u958B\u5167\u5BB9\u9650\u4F9D\u5E8F\u9078\u53D6\u539F\u6587\u6574\u6BB5"), i++);
  let shown = normalize48(row2.title48 + `
` + preview48);
  ([row2.pickDirection, row2.market48, row2.odds48].some((s) => s && normalize48(s) && shown.includes(normalize48(s))) || /(?:本場推薦|推薦方向|最終結論|下注方向|叔選|主推|(?:我|叔)(?:最後|決定|會)?(?:押|選擇|下注|推薦|買進)|過盤條件|賠率[:：]|推薦[:：])/.test(shown)) && reject48("\u6A19\u984C\u6216\u516C\u958B\u6BB5\u843D\u53EF\u80FD\u900F\u9732\u63A8\u85A6\uFF0C\u8ACB\u91CD\u65B0\u6838\u5C0D");
}
function transition48(old, patch, now2 = /* @__PURE__ */ new Date()) {
  let row2 = { ...old, ...patch }, converting = patch.format57 === "solo" && !old.format57 && !old.publishedAt && !old.isPublished && !old.isPublic && old.result === "pending" && old.edition48 === "daily" && !old.final48;
  if (row2.format57 === "solo" != (old.format57 === "solo") && !converting && reject48("\u53EA\u6709\u672A\u516C\u958B\u3001\u672A\u767C\u5E03\u7684\u539F\u59CB\u8349\u7A3F\u53EF\u8F49\u70BA\u7368\u7ACB\u8CFD\u4E8B"), converting && (!patch.analysis?.trim() || !patch.headline57 || !patch.body57 || !patch.direction57 || patch.isPublic || patch.isPublished) && reject48("\u8ACB\u53E6\u8CBC\u9010\u5B57\u539F\u7A3F\u8207\u516C\u958B\u7A3F\uFF0C\u5148\u7DAD\u6301\u672A\u516C\u958B\u8349\u7A3F"), ["format57", "headline57", "body57", "direction57"].some((k) => Object.hasOwn(patch, k))) {
    validate57(row2, "\u7DE8\u8F2F"), (!row2.format57 || Object.keys(patch).some((k) => !(converting && k === "analysis") && !["format57", "headline57", "body57", "direction57", "isPublic", "isPublished", "isTest"].includes(k))) && reject48("\u516C\u958B\u6587\u7AE0\u8ACB\u7368\u7ACB\u5132\u5B58");
    let versions = JSON.parse(old.history57 || "[]");
    versions.push({ ...converting ? { previousAnalysis: old.analysis } : {}, time: now2.toISOString(), format57: old.format57, headline57: old.headline57 ?? old.title48, body57: old.body57 ?? old.preview48, direction57: old.direction57 }), patch.history57 = JSON.stringify(versions);
  }
  let active = !!(row2.isPublished && row2.isPublic && !row2.isTest), locked = !!old.publishedAt || old.isPublic && old.isPublished && !old.isTest, fixed = ["analysis", "gameDate", "gameTime", "homeTeam", "awayTeam", "league", "pickDirection", "pickType", "confidence", "title48", "edition48", "market48", "odds48", "risk48", "preview48"];
  row2.format57 && !old.pickDirection && !old.market48 && patch.phase48 === "final" && !old.final48 && ((!patch.pickDirection?.trim() || !patch.market48?.trim()) && reject48("\u8ACB\u88DC\u767B\u539F\u59CB\u65B9\u5411\u53CA\u7CBE\u78BA\u76E4\u53E3"), /[0-9]/.test(patch.market48) || reject48("\u8ACB\u8F38\u5165\u7CBE\u78BA\u76E4\u53E3"));
  let supplement = !!(row2.format57 && !old.pickDirection && !old.market48 && patch.phase48 === "final" && !old.final48);
  if ((locked || old.edition48 && patch.edition48 !== void 0 && old.edition48 !== patch.edition48) && fixed.some((k) => !(supplement && (k === "pickDirection" || k === "market48")) && (old[k] ?? "") !== (row2[k] ?? "")) && reject48("\u5DF2\u767C\u5E03\u5B9A\u7A3F\u4E0D\u53EF\u8986\u5BEB\uFF0C\u8ACB\u4FDD\u7559\u6B77\u53F2"), !old.edition48)
    return patch.result?.startsWith("half_") && reject48("\u820A\u7A3F\u4E0D\u53EF\u88DC\u767B\u534A\u76E4"), old.result !== "pending" && patch.result && patch.result !== old.result && reject48("\u4E0D\u5F97\u8986\u84CB\u6B77\u53F2\u7D50\u7B97"), (patch.edition48 || patch.phase48 || patch.score48 || !locked && active) && reject48("\u820A\u7A3F\u6C92\u6709\u5206\u6BB5\u6B0A\u9650\uFF0C\u8ACB\u5148\u6838\u5C0D"), patch;
  if (locked || (check48(row2, active ? "\u767C\u5E03" : "\u5B58\u7A3F"), fixed.some((k) => !(converting && k === "analysis") && (old[k] ?? "") !== (row2[k] ?? "")) && reject48("\u5B9A\u7A3F\u5DF2\u5165\u5EAB\uFF0C\u82E5\u9700\u8ABF\u6574\u8ACB\u5148\u6BD4\u5C0D\u539F\u7A3F")), patch.score48 && !/^\d{1,3}\s*[:：-]\s*\d{1,3}$/.test(patch.score48) && reject48("\u8ACB\u4F9D\u5BA2\uFF1A\u4E3B\u586B\u5BEB\u6838\u5BE6\u7684\u7D42\u5834\u6BD4\u5206"), old.final48 && (patch.result !== void 0 && patch.result !== old.result || patch.phase48 && patch.phase48 !== old.phase48 || patch.score48 && patch.score48 !== old.score48) && reject48("\u5DF2\u6838\u5BE6\u7684\u8CFD\u679C\u4E0D\u53EF\u8986\u5BEB"), patch.phase48 === "final" && !old.final48) {
    let start = Date.parse(row2.gameDate + "T" + row2.gameTime + ":00+08:00");
    (!active || !locked || !Number.isFinite(start) || start >= +now2 || !patch.score48?.trim() || !patch.result || patch.result === "pending" || ["postponed", "cancelled"].includes(old.phase48 || "")) && reject48("\u8ACB\u5148\u78BA\u8A8D\u958B\u8CFD\u3001\u5B98\u65B9\u7D42\u5834\u3001\u6BD4\u5206\u53CA\u7D50\u7B97");
    let half = patch.result === "half_win" || patch.result === "half_lose", soccer = old.league === "Soccer" && old.pickType === "spread" && old.format57 === "solo";
    if (half && !soccer && reject48("\u534A\u76E4\u50C5\u652F\u63F4\u7368\u7ACB\u8DB3\u7403\u5168\u5834\u8B93\u7403"), soccer) {
      let line = handicap65(old.market48 || "");
      if (line === null && reject48("\u8ACB\u6838\u5C0D\u539F\u59CB\u5206\u62C6\u7DDA"), half || !Number.isInteger(2 * line)) {
        let [a, h] = patch.score48.split(/[:：-]/).map(Number), raw = normalize48(old.pickDirection).replace(/[−–]/g, "-"), name = raw.replace(/(?:受讓|讓分|[+-]\d.*)$/, ""), teams = [old.homeTeam, old.awayTeam].filter((t2) => name && normalize48(t2).endsWith(name)), team = teams[0], split = raw.slice(name.length);
        (teams.length !== 1 || !old.direction57?.startsWith(team) || split && /^[+-]/.test(split) && handicap65(split) !== line) && reject48("\u8ACB\u6838\u5C0D\u539F\u59CB\u968A\u4F0D\u53CA\u5206\u62C6\u7DDA"), grade65(team === old.homeTeam ? h - a : a - h, line) !== patch.result && reject48("\u6B63\u898F\u6642\u9593\u6BD4\u5206\u8207\u539F\u59CB\u8B93\u7403\u7D50\u7B97\u4E0D\u7B26");
      }
    }
    patch.final48 = now2;
  } else !old.final48 && (patch.score48 || patch.result && patch.result !== "pending") && reject48("\u5FC5\u9808\u5148\u6838\u5C0D\u6B63\u5F0F\u7D42\u5834");
  return patch.phase48 === "live" && Date.parse(row2.gameDate + "T" + row2.gameTime + ":00+08:00") > +now2 && reject48("\u5C1A\u672A\u958B\u8CFD"), { ...patch, audit48: JSON.stringify([...JSON.parse(old.audit48 || "[]"), { time: now2.toISOString(), phase: row2.phase48, public: active, result: row2.result, changed: Object.keys(patch).filter((k) => patch[k] !== old[k]) }]) };
}
var normalize48, init_access48 = __esm({
  "server/access48.ts"() {
    "use strict";
    init_grade65();
    init_solo60();
    normalize48 = (s) => s.normalize("NFKC").replace(/[\s\u200b-\u200f\ufeff]/g, "").toLowerCase();
  }
});

// shared/media20.ts
function https(s) {
  try {
    let u = new URL(s);
    return /^https:\/\/[^\s<>"\\]+$/.test(s) && !u.username && !u.password && u.hostname.includes(".") && (!/(^|\.)qmaoball\.com$/i.test(u.hostname) || /^\/articles\/[pg]-[1-9]\d*$/.test(u.pathname)) && s.length <= 1e3;
  } catch {
    return !1;
  }
}
function media(raw) {
  let i = raw.indexOf(trailer), text2 = i < 0 ? raw : raw.slice(0, i), images = [];
  try {
    let a = i < 0 ? [] : JSON.parse(raw.slice(i + trailer.length));
    if (!Array.isArray(a) || a.length > 5) throw Error();
    for (let x of a) {
      if (typeof x.id != "string" || !/^[a-f0-9]{12}$/.test(x.id) || images.some((y) => y.id === x.id) || typeof x.src != "string" || !/^data:image\/webp;base64,UklGR[A-Za-z0-9+/]+={0,2}$/.test(x.src) || ![x.alt, x.caption, x.credit, x.url].every((s) => typeof s == "string" && s.length <= 1e3) || !x.alt.trim() || x.url && !https(x.url)) throw Error();
      images.push(x);
    }
    return { text: text2, images, ok: !0 };
  } catch {
    return { text: text2, images: [], ok: !1 };
  }
}
function attach(text2, images) {
  let used = images.filter((x) => text2.split(/\r?\n/).some((l) => l.trim() === "[\u63D2\u5716 " + x.id + "]"));
  return text2 + (used.length ? trailer + JSON.stringify(used) : "");
}
function validBody(raw) {
  let { text: text2, images, ok } = media(raw);
  return ok && text2.length <= 15e3 && new TextEncoder().encode(raw).length <= 65535 && attach(text2, images) === raw && text2.split(/\r?\n/).every((l) => !l.startsWith("[\u63D2\u5716 ") || images.some((x) => l.trim() === "[\u63D2\u5716 " + x.id + "]"));
}
var trailer, plain20, init_media20 = __esm({
  "shared/media20.ts"() {
    "use strict";
    trailer = `
@qm-images20 `;
    plain20 = (text2) => text2.replace(/^::: [^\n]+\n([^\n]+)\n[\s\S]*?^:::\s*$/gm, `$1
`).replace(/^\[插圖 [a-f0-9]{12}\]\s*$/gm, "").trim();
  }
});

// shared/desk.ts
function unpack(text2) {
  let m = /^@qm14 (court|avatar|-) ([pg]-[1-9]\d*|-)\r?\n/.exec(text2);
  return { cover: m && m[1] !== "-" ? m[1] : "", related: m && m[2] !== "-" ? m[2] : "", ...media(m ? text2.slice(m[0].length) : text2) };
}
function expand(s) {
  let text2 = fold(s);
  return [text2, ...groups.filter((g) => !(g[0] === "\u7D05\u896A" && /\bnba\b/.test(text2)) && !(g[0] === "\u585E\u723E\u63D0\u514B" && /\bmlb\b/.test(text2)) && g.some((a) => /^[a-z0-9]{2,4}$/.test(a) ? new RegExp("\\b" + a + "\\b").test(text2) : text2.includes(a) || /^[a-z]/.test(a) && a.includes(" ") && new RegExp("\\b" + a.split(" ").pop() + "\\b").test(text2))).flat()].join(" ");
}
var topics, names, fold, groups, init_desk = __esm({
  "shared/desk.ts"() {
    "use strict";
    init_media20();
    topics = {
      nba: "\u5F9E\u5148\u767C\u7F3A\u53E3\u3001\u8F2A\u66FF\u5230\u6700\u5F8C\u4E00\u6CE2\u9632\u5B88\uFF0C\u5C0D\u7167\u6BCF\u5834\u8CFD\u524D\u5224\u65B7\u3002",
      mlb: "\u5F9E\u5148\u767C\u80FD\u5403\u4E0B\u7684\u5C40\u6578\uFF0C\u8B80\u5230\u9023\u65E5\u51FA\u8CFD\u7684\u725B\u68DA\u8CA0\u64D4\u3002",
      npb: "\u770B\u5148\u767C\u5C0D\u4F4D\u3001\u4EE3\u6253\u6642\u6A5F\u8207\u5F8C\u6BB5\u5B88\u5099\u5982\u4F55\u727D\u52D5\u4E00\u5206\u5DEE\u3002",
      wnba: "\u5F9E\u6301\u7403\u5206\u5DE5\u8207\u66FF\u88DC\u6DF1\u5EA6\uFF0C\u8FFD\u8E64\u4E0D\u540C\u9663\u5BB9\u7684\u653B\u5B88\u7BC0\u594F\u3002",
      football: "\u89C0\u5BDF\u4E2D\u5834\u58D3\u8FEB\u3001\u908A\u8DEF\u7A7A\u9593\u8207\u63DB\u4EBA\u5F8C\u7684\u653B\u5B88\u8B8A\u5316\u3002",
      review: "\u8CFD\u524D\u7684\u5047\u8A2D\uFF0C\u5728\u54EA\u4E00\u500B\u56DE\u5408\u8D77\u4E86\u8B8A\u5316\uFF1F\u5C0D\u7167\u539F\u6587\u8207\u8CFD\u5F8C\u7D00\u9304\uFF0C\u7559\u4E0B\u4E0B\u4E00\u6B21\u80FD\u6AA2\u67E5\u7684\u7DDA\u7D22\u3002",
      metrics: "\u5F9E\u56DE\u5408\u6578\u5230\u51FA\u624B\u5206\u5E03\uFF0C\u7528\u76F8\u540C\u5C3A\u5EA6\u6BD4\u8F03\u4E0D\u540C\u7BC0\u594F\u7684\u7403\u968A\u3002",
      tactics: "\u5F9E\u5C0D\u4F4D\u3001\u63A9\u8B77\u8207\u5354\u9632\uFF0C\u7406\u89E3\u7403\u968A\u600E\u9EBC\u88FD\u9020\u7A7A\u6A94\u3002",
      injuries: "\u5C11\u4E86\u4E00\u500B\u4EBA\uFF0C\u8AB0\u63A5\u4E0B\u4ED6\u7684\u4E0A\u5834\u6642\u9593\u8207\u6301\u7403\u4EFB\u52D9\uFF1F",
      bullpen: "\u5148\u767C\u9000\u5834\u5F8C\uFF0C\u9084\u6709\u54EA\u4E9B\u6295\u624B\u80FD\u63A5\u624B\u9AD8\u58D3\u5C40\u9762\uFF1F",
      classroom: "\u5F9E\u4E00\u5834\u770B\u904E\u7684\u7403\u958B\u59CB\uFF0C\u5B78\u8457\u6574\u7406\u8CFD\u524D\u689D\u4EF6\u3001\u5224\u8B80\u6578\u64DA\uFF0C\u518D\u6838\u5C0D\u81E8\u5834\u8B8A\u5316\u3002"
    }, names = [
      "\u6E56\u4EBA|\u6D1B\u6749\u78EF\u6E56\u4EBA|Los Angeles Lakers|LAL",
      "\u52C7\u58EB|\u91D1\u5DDE\u52C7\u58EB|Golden State Warriors|GSW",
      "\u585E\u723E\u63D0\u514B|\u585E\u723E\u8482\u514B|\u7DA0\u886B\u8ECD|\u7DA0\u8ECD|Boston Celtics|BOS",
      "\u96F7\u9706|Oklahoma City Thunder|OKC",
      "\u7368\u884C\u4FE0|\u5C0F\u725B|Dallas Mavericks|DAL",
      "\u91D1\u584A|\u4E39\u4F5B\u91D1\u584A|Denver Nuggets|DEN",
      "\u5FEB\u8247|Los Angeles Clippers|LAC",
      "\u592A\u967D|Phoenix Suns|PHX",
      "\u7070\u72FC|\u68EE\u6797\u72FC|Minnesota Timberwolves|MIN",
      "\u516C\u9E7F|Milwaukee Bucks|MIL",
      "\u71B1\u706B|\u9081\u963F\u5BC6\u71B1\u706B|Miami Heat|MIA",
      "\u9A0E\u58EB|Cleveland Cavaliers|CLE",
      "\u5C3C\u514B|New York Knicks|NYK",
      "\u4E03\u516D\u4EBA|76\u4EBA|Philadelphia 76ers|PHI",
      "\u99AC\u523A|San Antonio Spurs|SAS",
      "\u706B\u7BAD|Houston Rockets|HOU",
      "\u7070\u718A|Memphis Grizzlies|MEM",
      "\u570B\u738B|Sacramento Kings|SAC",
      "\u9D5C\u9D98|New Orleans Pelicans|NOP",
      "\u62D3\u8352\u8005|Portland Trail Blazers|POR",
      "\u7235\u58EB|Utah Jazz|UTA",
      "\u516C\u725B|Chicago Bulls|CHI",
      "\u6D3B\u585E|Detroit Pistons|DET",
      "\u6E9C\u99AC|\u6B65\u884C\u8005|Indiana Pacers|IND",
      "\u9B54\u8853|Orlando Magic|ORL",
      "\u8001\u9DF9|Atlanta Hawks|ATL",
      "\u9EC3\u8702|Charlotte Hornets|CHA",
      "\u66B4\u9F8D|Toronto Raptors|TOR",
      "\u7C43\u7DB2|Brooklyn Nets|BKN",
      "\u5DEB\u5E2B|Washington Wizards|WAS",
      "\u9053\u5947|\u6D1B\u6749\u78EF\u9053\u5947|Los Angeles Dodgers|LAD",
      "\u6D0B\u57FA|\u7D10\u7D04\u6D0B\u57FA|New York Yankees|NYY",
      "\u7D05\u896A|Boston Red Sox|BOS",
      "\u6559\u58EB|San Diego Padres|SD",
      "\u5927\u90FD\u6703|New York Mets|NYM",
      "\u8B80\u8CE3\u5DE8\u4EBA|\u8B80\u8CE3\u5DE8\u4EBA\u8ECD|Yomiuri Giants|\u5DE8\u4EBA\u968A",
      "\u962A\u795E\u864E|Hanshin Tigers|\u962A\u795E",
      "\u8EDF\u9280\u9DF9|SoftBank Hawks|\u8EDF\u9280",
      "\u65E5\u672C\u706B\u817F|Nippon Ham Fighters|\u706B\u817F",
      "\u5EAB\u91CC|\u67EF\u745E|Stephen Curry|Steph Curry",
      "\u8A79\u59C6\u65AF|\u8A79\u7687|LeBron James|LBJ",
      "\u5927\u8C37\u7FD4\u5E73|Shohei Ohtani|\u5927\u8C37"
    ], fold = (s) => s.normalize("NFKC").toLowerCase().replace(/(\d{4})[年./-](\d{1,2})[月./-](\d{1,2})日?/g, (_, y, m, d) => y + "-" + m.padStart(2, "0") + "-" + d.padStart(2, "0")).replace(/\s+/g, " ").trim(), groups = names.map((s) => s.split("|").map(fold));
  }
});

// drizzle/schema.ts
import {
  boolean,
  mediumtext,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar
} from "drizzle-orm/mysql-core";
var users, dailyPicks, featuredVideos, guides, init_schema = __esm({
  "drizzle/schema.ts"() {
    "use strict";
    users = mysqlTable("users", {
      /**
       * Surrogate primary key. Auto-incremented numeric value managed by the database.
       * Use this for relations between tables.
       */
      id: int("id").autoincrement().primaryKey(),
      /** Stable identifier used by the site's authentication provider. */
      openId: varchar("openId", { length: 64 }).notNull().unique(),
      name: text("name"),
      email: varchar("email", { length: 320 }),
      loginMethod: varchar("loginMethod", { length: 64 }),
      role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
      lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
    }), dailyPicks = mysqlTable("daily_picks", {
      id: int("id").autoincrement().primaryKey(),
      /** 比賽日期 (台灣時間，格式如 2026-03-17) */
      gameDate: varchar("gameDate", { length: 10 }).notNull(),
      /** 比賽時間 (台灣時間，格式如 19:00，可選) */
      gameTime: varchar("gameTime", { length: 5 }),
      /** 聯賽類型 */
      league: mysqlEnum("league", [
        "NBA",
        "WNBA",
        "KBL",
        "CBA",
        "MLB",
        "NPB",
        "KBO",
        "Soccer",
        "WBC",
        "WorldCup2026",
        "Other"
      ]).notNull(),
      /** 主隊名稱 */
      homeTeam: varchar("homeTeam", { length: 100 }).notNull(),
      /** 客隊名稱 */
      awayTeam: varchar("awayTeam", { length: 100 }).notNull(),
      /** 盤口類型：讓分 (spread) / 總分 (total) / 獨贏 (moneyline) */
      pickType: mysqlEnum("pickType", ["spread", "total", "moneyline"]).notNull(),
      /** 推薦方向，例如「湖人 +2.5」或「大 219.5」 */
      pickDirection: varchar("pickDirection", { length: 200 }).notNull(),
      edition48: varchar("edition48", { length: 12 }),
      preview48: text("preview48"),
      title48: varchar("title48", { length: 200 }),
      market48: varchar("market48", { length: 120 }),
      odds48: varchar("odds48", { length: 80 }),
      risk48: text("risk48"),
      phase48: varchar("phase48", { length: 16 }),
      score48: varchar("score48", { length: 100 }),
      final48: timestamp("final48"),
      format57: varchar("format57", { length: 8 }),
      headline57: varchar("headline57", { length: 200 }),
      body57: text("body57"),
      direction57: varchar("direction57", { length: 200 }),
      history57: mediumtext("history57"),
      audit48: text("audit48"),
      seoTitle: varchar("seoTitle", { length: 160 }),
      seoDescription: varchar("seoDescription", { length: 320 }),
      isTest: boolean("isTest").default(!1).notNull(),
      publishedAt: timestamp("publishedAt"),
      contentEditedAt: timestamp("contentEditedAt"),
      analysis: text("analysis").notNull(),
      /** 信心等級 1-10（10 顆星滿星） */
      confidence: int("confidence").notNull().default(5),
      /** 推薦結果：pending / win / lose / push */
      result: mysqlEnum("result", ["pending", "win", "lose", "push", "half_win", "half_lose"]).default("pending").notNull(),
      /** 是否公開顯示 */
      isPublished: boolean("isPublished").default(!0).notNull(),
      /** 是否納入經驗證的公開紀錄白名單；舊資料及非後台來源預設不納入。 */
      isPublic: boolean("isPublic").default(!1).notNull(),
      /** 建立者 ID (管理員) */
      createdBy: int("createdBy"),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    }), featuredVideos = mysqlTable("featured_videos", {
      id: int("id").autoincrement().primaryKey(),
      /** 影片標題 */
      title: varchar("title", { length: 200 }).notNull(),
      /** 影片描述 */
      description: text("description"),
      /** IG Reels 或影片 URL */
      videoUrl: varchar("videoUrl", { length: 500 }).notNull(),
      /** 縮圖 URL（可選） */
      thumbnailUrl: varchar("thumbnailUrl", { length: 500 }),
      /** 影片類型：ig_reel / youtube / other */
      videoType: mysqlEnum("videoType", ["ig_reel", "youtube", "other"]).default("ig_reel").notNull(),
      /** 排序順序（數字越小越前面） */
      sortOrder: int("sortOrder").default(0).notNull(),
      /** 是否顯示 */
      isActive: boolean("isActive").default(!0).notNull(),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    }), guides = mysqlTable("editorial_articles", {
      id: int("id").autoincrement().primaryKey(),
      title: varchar("title", { length: 200 }).notNull(),
      category: varchar("category", { length: 32 }).notNull(),
      body: text("body").notNull(),
      isPublished: boolean("isPublished").default(!1).notNull(),
      seoTitle: varchar("seoTitle", { length: 160 }),
      seoDescription: varchar("seoDescription", { length: 320 }),
      isTest: boolean("isTest").default(!1).notNull(),
      publishedAt: timestamp("publishedAt"),
      createdAt: timestamp("createdAt").defaultNow().notNull(),
      updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
    });
  }
});

// server/db.ts
var db_exports = {};
__export(db_exports, {
  articlesData: () => articlesData,
  createPick: () => createPick,
  createVideo: () => createVideo,
  deletePick: () => deletePick,
  deleteVideo: () => deleteVideo,
  getActiveVideos: () => getActiveVideos,
  getAllPicks: () => getAllPicks,
  getAllPublishedRecordPicks: () => getAllPublishedRecordPicks,
  getAllVideos: () => getAllVideos,
  getDb: () => getDb,
  getPickById: () => getPickById,
  getPickStats: () => getPickStats,
  getPublishedPicks: () => getPublishedPicks,
  getUserByOpenId: () => getUserByOpenId,
  halfReady65: () => halfReady65,
  listGuides: () => listGuides,
  preparePublicReads: () => preparePublicReads,
  saveGuide: () => saveGuide,
  updatePick: () => updatePick,
  updateVideo: () => updateVideo,
  upsertUser: () => upsertUser
});
import { createHash } from "node:crypto";
import { TRPCError as TRPCError2 } from "@trpc/server";
import {
  eq,
  desc,
  and,
  notBetween,
  getTableColumns,
  gte,
  sql,
  asc
} from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { createPool as createPool2 } from "mysql2";
async function getDb() {
  if (!_db && process.env.DATABASE_URL)
    try {
      let url = new URL(process.env.DATABASE_URL), pool2 = createPool2({
        connectionLimit: 4,
        queueLimit: 64,
        timezone: "Z",
        host: url.hostname,
        port: Number(url.port || 3306),
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: url.pathname.replace(/^\//, ""),
        ssl: { rejectUnauthorized: !0 }
      });
      pool2.on(
        "connection",
        (connection) => connection.query("SET time_zone = '+00:00'")
      ), _db = drizzle(pool2);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error), _db = null;
    }
  return _db;
}
async function preparePublicReads() {
  let db2 = await getDb();
  if (!db2) throw Error("Database unavailable");
  let pool2 = db2.$client.promise(), held = [];
  try {
    for (let i = 0; i < 4; i++) {
      let c = await pool2.getConnection();
      held.push(c), await c.query("SELECT isTest,contentEditedAt,publishedAt,edition48,preview48,phase48,score48,final48,audit48,title48,market48,odds48,risk48 FROM daily_picks LIMIT 0"), await c.query("SELECT category,publishedAt FROM editorial_articles LIMIT 0"), await c.query("SELECT gate_id,revision FROM editorial_gate LIMIT 0");
    }
  } finally {
    for (let c of held) c.release();
  }
}
async function upsertUser(user) {
  if (!user.openId)
    throw new Error("User openId is required for upsert");
  let db2 = await getDb();
  if (!db2) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }
  try {
    let values = {
      openId: user.openId
    }, updateSet = {}, textFields = ["name", "email", "loginMethod"], assignNullable = (field) => {
      let value = user[field];
      if (value === void 0) return;
      let normalized = value ?? null;
      values[field] = normalized, updateSet[field] = normalized;
    };
    textFields.forEach(assignNullable), user.lastSignedIn !== void 0 && (values.lastSignedIn = user.lastSignedIn, updateSet.lastSignedIn = user.lastSignedIn), user.role !== void 0 && (values.role = user.role, updateSet.role = user.role), values.lastSignedIn || (values.lastSignedIn = /* @__PURE__ */ new Date()), Object.keys(updateSet).length === 0 && (updateSet.lastSignedIn = /* @__PURE__ */ new Date()), await db2.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet
    });
  } catch (error) {
    throw console.error("[Database] Failed to upsert user:", error), error;
  }
}
async function getUserByOpenId(openId) {
  let db2 = await getDb();
  if (!db2) {
    console.warn("[Database] Cannot get user: database not available");
    return;
  }
  let result = await db2.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getPublishedPicks(limit = 10) {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let db2 = await getDb();
  return db2 ? db2.select({
    id: dailyPicks.id,
    gameDate: dailyPicks.gameDate,
    gameTime: dailyPicks.gameTime,
    league: dailyPicks.league,
    homeTeam: dailyPicks.homeTeam,
    awayTeam: dailyPicks.awayTeam,
    pickType: safe48.pickType,
    pickDirection: safe48.pickDirection,
    analysis: safe48.analysis,
    confidence: safe48.confidence,
    result: safe48.result
  }).from(dailyPicks).where(readable).orderBy(desc(dailyPicks.gameDate), desc(dailyPicks.createdAt), desc(dailyPicks.id)).limit(limit) : [];
}
async function getAllPublishedRecordPicks() {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available for public record");
  return db2.select({
    id: dailyPicks.id,
    gameDate: dailyPicks.gameDate,
    homeTeam: dailyPicks.homeTeam,
    awayTeam: dailyPicks.awayTeam,
    pickDirection: sql`CASE WHEN ${article57} AND ${open48} AND COALESCE(${dailyPicks.market48},'')<>'' AND LOCATE(${dailyPicks.market48},${dailyPicks.pickDirection})=0 THEN CONCAT(${dailyPicks.pickDirection},' ',${dailyPicks.market48}) ELSE ${safe48.pickDirection} END`,
    result: safe48.result,
    league: dailyPicks.league,
    analysis: sql`LEFT(TRIM(${safe48.analysis}), 256)`,
    confidence: safe48.confidence,
    pickType: safe48.pickType,
    gameTime: dailyPicks.gameTime
  }).from(dailyPicks).where(and(gte(dailyPicks.gameDate, "2026-10-01"), visible)).orderBy(
    desc(dailyPicks.gameDate),
    desc(dailyPicks.createdAt),
    desc(dailyPicks.id)
  );
}
async function getAllPicks(limit = 50) {
  let db2 = await getDb();
  return db2 ? db2.select().from(dailyPicks).orderBy(desc(dailyPicks.gameDate), desc(dailyPicks.createdAt), desc(dailyPicks.id)).limit(limit) : [];
}
async function halfReady65() {
  let db2 = await getDb();
  if (!db2) return !1;
  let [cols] = await db2.$client.promise().query("SHOW COLUMNS FROM daily_picks LIKE 'result'"), type = String(cols[0]?.Type);
  return type.includes("'half_win'") && type.includes("'half_lose'");
}
async function createPick(pick) {
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available");
  let row2 = { ...pick, edition48: pick.edition48 ?? "daily", phase48: "scheduled", result: "pending" };
  return row2.format57 && (row2.title48 ??= row2.headline57, row2.format57 !== "solo" && !row2.analysis && row2.edition48 === "daily" && (row2.analysis = row2.body57 || "")), check48(row2), db2.transaction(async (tx) => {
    await tx.execute(sql`INSERT INTO editorial_gate(gate_id,revision) VALUES(1,1) ON DUPLICATE KEY UPDATE revision=revision+1`);
    let matches2 = await tx.select({ analysis: dailyPicks.analysis, title: dailyPicks.title48, day: dailyPicks.gameDate, league: dailyPicks.league, home: dailyPicks.homeTeam, away: dailyPicks.awayTeam }).from(dailyPicks).where(and(eq(dailyPicks.isTest, !1), notBetween(dailyPicks.id, 402, 1289))).for("update"), norm2 = normalize48;
    matches2.some((m) => row2.analysis && norm2(m.analysis) === norm2(row2.analysis) || m.title && norm2(m.title) === norm2(row2.title48) || m.day === row2.gameDate && m.league === row2.league && [m.home, m.away].map(norm2).sort().join("|") === [row2.homeTeam, row2.awayTeam].map(norm2).sort().join("|")) && reject48("\u5DF2\u6709\u76F8\u540C\u8CFD\u4E8B\u3001\u6A19\u984C\u6216\u5167\u6587\uFF0C\u8ACB\u5148\u6BD4\u5C0D");
    let publishedAt = pick.isPublished && pick.isPublic && !pick.isTest ? /* @__PURE__ */ new Date() : null;
    return tx.insert(dailyPicks).values({ ...row2, publishedAt, audit48: JSON.stringify([{ time: (/* @__PURE__ */ new Date()).toISOString(), public: !!publishedAt, phase: "scheduled" }]) });
  });
}
async function updatePick(id2, data) {
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available");
  let firstPublic = sql`coalesce(${dailyPicks.publishedAt},case
 when ${data.isPublished ?? dailyPicks.isPublished} and ${data.isPublic ?? dailyPicks.isPublic} and not ${data.isTest ?? dailyPicks.isTest} then CURRENT_TIMESTAMP end)`, publicationChange = data.isPublished !== void 0 || data.isPublic !== void 0 || data.isTest !== void 0;
  return db2.transaction(async (tx) => {
    let [current] = await tx.select().from(dailyPicks).where(eq(dailyPicks.id, id2)).for("update");
    if (current || reject48("\u627E\u4E0D\u5230\u63A8\u85A6"), data = transition48(current, data), data.result?.startsWith("half_")) {
      let [cols] = await tx.execute(sql`SHOW COLUMNS FROM daily_picks LIKE 'result'`);
      String(cols[0]?.Type).includes("'half_lose'") || reject48("\u8CC7\u6599\u5EAB\u5C1A\u672A\u652F\u63F4\u534A\u76E4\uFF0C\u8ACB\u4FDD\u7559\u672A\u7D50\u7B97");
    }
    let substantive = ["analysis", "league", "homeTeam", "awayTeam", "pickDirection", "gameDate", "gameTime"].some((k) => data[k] !== void 0 && data[k] !== current?.[k]), wasPublic = current?.isPublic && current.isPublished && !current.isTest;
    await tx.update(dailyPicks).set({
      publishedAt: publicationChange ? wasPublic ? sql`coalesce(${dailyPicks.publishedAt},${dailyPicks.createdAt})` : firstPublic : void 0,
      ...data,
      contentEditedAt: substantive || data.history57 || data.phase48 || data.final48 ? sql`CURRENT_TIMESTAMP` : void 0
    }).where(eq(dailyPicks.id, id2));
  });
}
async function deletePick(id2) {
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available");
  let [deleted] = await db2.delete(dailyPicks).where(and(eq(dailyPicks.id, id2), sql`${dailyPicks.publishedAt} IS NULL AND ${dailyPicks.isPublished}=0 AND ${dailyPicks.result}='pending' AND ${dailyPicks.edition48} IS NOT NULL`));
  deleted.affectedRows || reject48("\u5DF2\u767C\u5E03\u6216\u6B77\u53F2\u63A8\u85A6\u53EA\u80FD\u64A4\u56DE\uFF0C\u4E0D\u53EF\u522A\u9664");
}
async function getPickById(id2) {
  let db2 = await getDb();
  if (!db2) return;
  let result = await db2.select().from(dailyPicks).where(eq(dailyPicks.id, id2)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getActiveVideos() {
  let db2 = await getDb();
  return db2 ? db2.select().from(featuredVideos).where(eq(featuredVideos.isActive, !0)).orderBy(asc(featuredVideos.sortOrder), desc(featuredVideos.createdAt)) : [];
}
async function getAllVideos() {
  let db2 = await getDb();
  return db2 ? db2.select().from(featuredVideos).orderBy(asc(featuredVideos.sortOrder), desc(featuredVideos.createdAt)) : [];
}
async function createVideo(video) {
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available");
  return db2.insert(featuredVideos).values(video);
}
async function updateVideo(id2, data) {
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available");
  await db2.update(featuredVideos).set(data).where(eq(featuredVideos.id, id2));
}
async function deleteVideo(id2) {
  let db2 = await getDb();
  if (!db2) throw new Error("Database not available");
  await db2.delete(featuredVideos).where(eq(featuredVideos.id, id2));
}
async function getPickStats() {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let db2 = await getDb();
  if (!db2)
    return {
      total: 0,
      wins: 0,
      losses: 0,
      pushes: 0,
      halfWins: 0,
      halfLosses: 0,
      pending: 0,
      winRate: 0,
      byLeague: []
    };
  let snapshot = await db2.select({
    id: dailyPicks.id,
    gameDate: dailyPicks.gameDate,
    league: dailyPicks.league,
    result: safe48.result,
    homeTeam: dailyPicks.homeTeam,
    awayTeam: dailyPicks.awayTeam,
    pickDirection: safe48.pickDirection,
    pickType: safe48.pickType,
    confidence: safe48.confidence
  }).from(dailyPicks).where(and(visible, gte(dailyPicks.gameDate, "2026-10-01"))).orderBy(desc(dailyPicks.gameDate), desc(dailyPicks.createdAt), desc(dailyPicks.id)), allSettled = snapshot.filter((p) => p.result !== "pending"), halves = (rows) => ({ halfWins: rows.filter((p) => p.result === "half_win").length, halfLosses: rows.filter((p) => p.result === "half_lose").length }), wins = allSettled.filter((p) => p.result === "win").length, losses = allSettled.filter((p) => p.result === "lose").length, pushes = allSettled.filter((p) => p.result === "push").length, total = allSettled.length, winRate = wins + losses > 0 ? Math.round(wins / (wins + losses) * 1e3) / 10 : 0, pendingRows = snapshot.filter((p) => p.result === "pending"), leagues = [
    "NBA",
    "WNBA",
    "KBL",
    "CBA",
    "MLB",
    "NPB",
    "KBO",
    "Soccer",
    "WBC",
    "WorldCup2026",
    "Other"
  ], byLeague = leagues.map((league) => {
    let leaguePicks = allSettled.filter((p) => p.league === league), lWins = leaguePicks.filter((p) => p.result === "win").length, lLosses = leaguePicks.filter((p) => p.result === "lose").length, lTotal = leaguePicks.length, lWinRate = lWins + lLosses > 0 ? Math.round(lWins / (lWins + lLosses) * 1e3) / 10 : 0;
    return {
      league,
      total: lTotal,
      ...halves(leaguePicks),
      wins: lWins,
      losses: lLosses,
      winRate: lWinRate
    };
  }).filter((l) => l.total > 0), recentSettled = allSettled.slice(0, 20), monthMap = /* @__PURE__ */ new Map();
  for (let p of allSettled) {
    let month = p.gameDate.substring(0, 7);
    monthMap.has(month) || monthMap.set(month, []), monthMap.get(month).push(p);
  }
  let monthlyBreakdown = Array.from(monthMap.entries()).sort((a, b) => b[0].localeCompare(a[0])).map(([month, picks]) => {
    let mWins = picks.filter((p) => p.result === "win").length, mLosses = picks.filter((p) => p.result === "lose").length, mPushes = picks.filter((p) => p.result === "push").length, mTotal = picks.length, mWinRate = mWins + mLosses > 0 ? Math.round(mWins / (mWins + mLosses) * 1e3) / 10 : 0, mByLeague = leagues.map((league) => {
      let lPicks = picks.filter((p) => p.league === league), lW = lPicks.filter((p) => p.result === "win").length, lL = lPicks.filter((p) => p.result === "lose").length, lT = lPicks.length, lR = lW + lL > 0 ? Math.round(lW / (lW + lL) * 1e3) / 10 : 0;
      return { league, total: lT, ...halves(lPicks), wins: lW, losses: lL, winRate: lR };
    }).filter((l) => l.total > 0);
    return {
      month,
      total: mTotal,
      ...halves(picks),
      wins: mWins,
      losses: mLosses,
      pushes: mPushes,
      winRate: mWinRate,
      byLeague: mByLeague
    };
  });
  return {
    total,
    wins,
    losses,
    pushes,
    ...halves(allSettled),
    pending: pendingRows.length,
    winRate,
    byLeague,
    monthlyBreakdown,
    recentResults: recentSettled.map((p) => ({
      id: p.id,
      gameDate: p.gameDate,
      league: p.league,
      homeTeam: p.homeTeam,
      awayTeam: p.awayTeam,
      pickDirection: p.pickDirection,
      pickType: p.pickType,
      result: p.result,
      confidence: p.confidence
    }))
  };
}
async function articlesData(path4 = "", fullSearch = !1) {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let pickId = Number(/^\/articles\/p-(\d+)$/.exec(path4)?.[1] || 0), guideId = Number(/^\/articles\/g-(\d+)$/.exec(path4)?.[1] || 0), db2 = await getDb();
  if (!db2) throw Error("Database unavailable");
  let [picks, posts] = await Promise.all([
    db2.select({
      ...publicFields,
      analysis: sql`IF(${fullSearch} OR ${dailyPicks.id}=${pickId}, ${safe48.analysis}, LEFT(TRIM(${safe48.analysis}), 512))`
    }).from(dailyPicks).where(readable),
    db2.select({
      ...getTableColumns(guides),
      ...path4 === "" ? { characters: sql`CHAR_LENGTH(REGEXP_REPLACE(SUBSTRING_INDEX(${guides.body}, ${`
@qm-images20 `},1), '[[:space:]]+', ''))` } : {},
      body: sql`IF(${guides.id}=${guideId},${guides.body},LEFT(SUBSTRING_INDEX(${guides.body}, ${`
@qm-images20 `},1),${fullSearch ? 15e3 : 512}))`
    }).from(guides).where(and(eq(guides.isPublished, !0), eq(guides.isTest, !1)))
  ]);
  return { picks, posts };
}
function revision(row2) {
  return createHash("sha256").update(JSON.stringify([row2.id, row2.title, row2.category, row2.body, row2.seoTitle, row2.seoDescription, row2.isPublished, row2.isTest, row2.publishedAt, row2.updatedAt])).digest("hex");
}
async function listGuides() {
  let db2 = await getDb();
  if (!db2) throw Error("Database unavailable");
  return (await db2.select().from(guides).orderBy(desc(guides.updatedAt))).map((row2) => ({ ...row2, revision: revision(row2) }));
}
async function saveGuide(input) {
  let db2 = await getDb();
  if (!db2) throw Error("Database unavailable");
  let { id: id2, revision: expected, ...data } = input, publish = data.isPublished && !data.isTest, norm2 = (s) => s.normalize("NFKC").replace(/[\s\u200b\ufeff]/g, "").toLowerCase();
  function conflict() {
    throw new TRPCError2({ code: "CONFLICT", message: "\u8ACB\u6BD4\u5C0D\u76EE\u524D\u7A3F\u4EF6" });
  }
  let visibleText = plain20(unpack(data.body).text).replace(/^賽前原文[：:][^\n]*\n對應賽事[：:][^\n]*(?:\n|$)/, "").replace(/^##+\s+.*$/gm, "");
  publish && !norm2(visibleText) && conflict(), (!norm2(data.title) || !norm2(plain20(unpack(data.body).text)) || data.isPublished && data.isTest) && conflict();
  let same = (a) => a.title === data.title && a.body === data.body && a.category === data.category && a.isTest === !!data.isTest && a.isPublished === !!data.isPublished && (a.seoTitle ?? "") === (data.seoTitle ?? "") && (a.seoDescription ?? "") === (data.seoDescription ?? "");
  return db2.transaction(async (tx) => {
    await tx.execute(sql`INSERT INTO editorial_gate(gate_id,revision) VALUES(1,1) ON DUPLICATE KEY UPDATE revision=revision+1`);
    let rows = await tx.select().from(guides).for("update"), prior = rows.find((r) => r.id === id2), found = rows.filter((r) => r.id !== id2 && (norm2(r.title) === norm2(data.title) || norm2(plain20(unpack(r.body).text)) === norm2(plain20(unpack(data.body).text)))), key2 = id2;
    if (id2)
      (!prior || expected !== revision(prior) || found.length) && conflict(), await tx.update(guides).set({ ...data, publishedAt: publish ? prior.publishedAt ?? /* @__PURE__ */ new Date() : void 0 }).where(eq(guides.id, id2));
    else if (found.length)
      (found.length !== 1 || !same(found[0]) || found[0].publishedAt) && conflict(), key2 = found[0].id;
    else {
      let [inserted] = await tx.insert(guides).values({ ...data, publishedAt: publish ? /* @__PURE__ */ new Date() : null });
      key2 = inserted.insertId;
    }
    key2 || conflict();
    let [row2] = await tx.select().from(guides).where(eq(guides.id, key2)).for("update");
    return (!row2 || !same(row2) || !prior && !publish && row2.publishedAt || publish && !row2.publishedAt) && conflict(), { success: !0, id: key2, revision: revision(row2), status: publish ? "public" : row2.publishedAt ? "withdrawn" : "private" };
  });
}
var _db, visible, legacy48, done48, open48, article57, title57, safe48, readable, publicFields, init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_access48();
    init_media20();
    init_desk();
    init_schema();
    _db = null;
    visible = and(
      eq(dailyPicks.isPublished, !0),
      eq(dailyPicks.isPublic, !0),
      eq(dailyPicks.isTest, !1),
      notBetween(dailyPicks.id, 402, 1289)
    ), legacy48 = sql`(${dailyPicks.edition48} IS NULL AND ${dailyPicks.createdAt}<'2026-12-27 00:00:00' AND ${dailyPicks.result} IN ('win','lose','push'))`, done48 = sql`(${dailyPicks.phase48}='final' AND ${dailyPicks.final48} IS NOT NULL AND ${dailyPicks.final48}<=UTC_TIMESTAMP() AND length(trim(${dailyPicks.score48}))>0 AND ${dailyPicks.result} IN ('win','lose','push','half_win','half_lose'))`, open48 = sql`(${legacy48} OR (${dailyPicks.edition48}='daily' AND ${done48}))`, article57 = sql`(${dailyPicks.format57} IN ('long','short','solo') AND ${dailyPicks.edition48} IN ('daily','member'))`, title57 = sql`IF(${article57},${dailyPicks.headline57},${dailyPicks.title48})`, safe48 = {
      analysis: sql`CASE WHEN ${article57} THEN ${dailyPicks.body57} WHEN ${open48} THEN ${dailyPicks.analysis} WHEN ${dailyPicks.edition48} IN ('daily','member') THEN COALESCE(${dailyPicks.preview48},'') ELSE '' END`,
      pickDirection: sql`CASE WHEN ${open48} THEN ${dailyPicks.pickDirection}
 WHEN ${dailyPicks.format57} IN ('short','solo') AND ${dailyPicks.edition48}='daily' AND ${dailyPicks.direction57} IN ('大分','小分',CONCAT(${dailyPicks.homeTeam},'受讓'),CONCAT(${dailyPicks.homeTeam},'讓分'),CONCAT(${dailyPicks.awayTeam},'受讓'),CONCAT(${dailyPicks.awayTeam},'讓分')) THEN ${dailyPicks.direction57} ELSE '' END`,
      pickType: sql`IF(${open48},${dailyPicks.pickType},NULL)`,
      confidence: sql`IF(${open48},${dailyPicks.confidence},NULL)`,
      seoTitle: sql`IF(${legacy48},${dailyPicks.seoTitle},${title57})`,
      seoDescription: sql`IF(${legacy48},${dailyPicks.seoDescription},NULL)`,
      result: sql`IF(${legacy48} OR ${done48},${dailyPicks.result},'pending')`
    }, readable = and(visible, sql`${safe48.analysis} REGEXP '[^[:space:]]'`), publicFields = {
      format57: dailyPicks.format57,
      title48: title57,
      phase48: dailyPicks.phase48,
      edition48: dailyPicks.edition48,
      score48: sql`IF(${done48},${dailyPicks.score48},NULL)`,
      market48: sql`IF(${open48},${dailyPicks.market48},NULL)`,
      odds48: sql`NULL`,
      id: dailyPicks.id,
      gameDate: dailyPicks.gameDate,
      gameTime: dailyPicks.gameTime,
      league: dailyPicks.league,
      homeTeam: dailyPicks.homeTeam,
      awayTeam: dailyPicks.awayTeam,
      pickType: safe48.pickType,
      pickDirection: safe48.pickDirection,
      analysis: safe48.analysis,
      confidence: safe48.confidence,
      result: safe48.result,
      createdAt: dailyPicks.createdAt,
      contentEditedAt: dailyPicks.contentEditedAt,
      updatedAt: dailyPicks.updatedAt,
      publishedAt: dailyPicks.publishedAt,
      seoTitle: safe48.seoTitle,
      seoDescription: safe48.seoDescription,
      isPublic: dailyPicks.isPublic,
      isPublished: dailyPicks.isPublished,
      isTest: dailyPicks.isTest
    };
  }
});

// server/opening54.ts
function duplicate(text2, p) {
  let s = key(text2), a = key(p.awayTeam), h = key(p.homeTeam);
  if (a && h && ["@", "\u5C0D", "\u5C0D\u4E0A", "vs", "vs.", "\u4F5C\u5BA2"].some((j) => s.toLowerCase() === (a + j + h).toLowerCase())) return !0;
  if (!p.gameTime) return !1;
  let [year, month, day2] = p.gameDate.split("-").map(Number), [hour, minute] = p.gameTime.split(":").map(Number), t2 = key(text2.normalize("NFKC").trim().replace(/(\d)\s+(?=\d{1,2}:)/, "$1\u53F0\u7063\u6642\u9593")).replace(/^(?:台灣開賽時間|台灣時間|開賽時間|台北時間):?/, ""), d = t2.match(/^(?:(\d{4})[年/.-])?(\d{1,2})[月/.-](\d{1,2})日?(?=$|[^\d])/);
  if (d && (d[1] && +d[1] !== year || +d[2] !== month || +d[3] !== day2)) return !1;
  let clock = t2.slice(d?.[0].length || 0).replace(/^台灣時間/, "");
  if (d && !clock) return !0;
  let m = clock.match(/^(早上|上午|凌晨|下午|晚上|中午)?(\d{1,2})(?::(\d{2})|[點時](?:(半)|(\d{1,2})分?|整)?)$/);
  if (!m) return !1;
  let n = +m[2];
  return m[1] && (n < 1 || n > 12) ? !1 : (m[1] ? n % 12 + (/下午|晚上|中午/.test(m[1]) ? 12 : 0) : n) === hour && (m[4] ? 30 : Number(m[3] || m[5] || 0)) === minute;
}
function displayBody(raw, p) {
  let lines = raw.split(/\r?\n/), i = 0;
  for (; i < lines.length && (!lines[i].trim() || lines[i].trim() === p.title.trim() || duplicate(lines[i], p)); ) i++;
  return i > 0 && i < lines.length ? lines.slice(i).join(`
`) : raw;
}
var key, init_opening54 = __esm({
  "server/opening54.ts"() {
    "use strict";
    key = (s) => s.normalize("NFKC").replace(/\s/g, "");
  }
});

// server/lead53.ts
function publicLead(body, title, league = "", away = "", home = "") {
  let key2 = (s) => s.normalize("NFKC").replace(/\s+/g, "").toLowerCase();
  for (let raw of body.split(/\r?\n/)) {
    let line = raw.trim(), s = key2(line);
    if (!s || s === key2(title) || s === key2(league) || s.replace(/^標題:/, "") === key2(title) || /^(?:#|\||資料來源|對應賽事|賽前原文|聯盟:|賽事:|對戰:|時間:|比賽時間|開賽時間|\[插圖)|https?:\/\/|[<>@]/i.test(s) || /^(?:nba|wnba|mlb|npb|cpbl|nhl|nfl|中職|日職|英超)(?:例行賽|季後賽|賽前分析)?$/i.test(s) || /^(?:台灣時間|台北時間|台灣|明天|今天|明日|今日)?(?:\d{4}[年/.-])?\d{1,2}[月/.-]\d{1,2}(?!\d)/.test(s) && !/[，。！？]/.test(s) || /^(?:台灣時間|台北時間)?(?:明天|今天|明日|今日)?(?:早上|凌晨|上午|下午|晚上|中午)?\d{1,2}(?:點|時|:)/.test(s) && !/[，。！？]/.test(s) || !/[，。！？]/.test(s) && (/(?:vs\.?|對戰|迎戰)/i.test(s) || away && home && s.includes(key2(away)) && s.includes(key2(home))) || /推薦方向|最終推薦|我押|叔選|過盤條件|賠率|獨贏|受讓|讓分|大小分|[+-]\d|讓\d|盤口[:：]|@\d/.test(s) || s.length < 8 || /^(?:資料來源|查核時間|製表|圖說|圖片來源|圖卡|##|\[|【資料|文章來源|原文連結)/.test(s)) continue;
    if (Array.from(line).length <= 130) return line;
    let sentence = line.match(/^.{1,129}?[。！？]/);
    if (sentence) return sentence[0];
  }
  return "";
}
var init_lead53 = __esm({
  "server/lead53.ts"() {
    "use strict";
  }
});

// shared/publicRecord.ts
function sortPublicRecords(records) {
  return [...records].sort((a, b) => b.gameDate.localeCompare(a.gameDate));
}
function formatPublicRecordDate(gameDate) {
  return gameDate.replace(/-/g, ".");
}
var RECORD_TITLE, RECORD_DESCRIPTION, RECORD_HEADLINE, RECORD_LINE_URL, RECORD_RESULTS, init_publicRecord = __esm({
  "shared/publicRecord.ts"() {
    "use strict";
    RECORD_TITLE = "\u516C\u958B\u7D00\u9304\uFF5C\u6372\u6BDB\u53D4\u7684\u7D50\u69CB\u5B78", RECORD_DESCRIPTION = "\u4F9D\u65E5\u671F\u5B8C\u6574\u5217\u51FA\u516C\u958B\u63A8\u85A6\u7684\u5C0D\u6230\u3001\u65B9\u5411\u8207\u7D50\u679C\uFF0C\u904E\u8207\u6C92\u904E\u90FD\u4FDD\u7559\u3002", RECORD_HEADLINE = "\u6211\u5728\u6BCF\u4E00\u5F35\u63A8\u85A6\u88E1\u90FD\u6703\u5148\u5BEB\u660E\u300E\u9019\u5F35\u6703\u6B7B\u5728\u54EA\u300F\u3002", RECORD_LINE_URL = "https://line.me/ti/p/GAcasRER3a", RECORD_RESULTS = {
      win: { label: "\u2705 \u904E", className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-400" },
      lose: { label: "\u274C \u6C92\u904E", className: "border-red-400/30 bg-red-400/10 text-red-400" },
      half_win: { label: "\u534A\u8D0F", className: "text-emerald-400" },
      half_lose: { label: "\u534A\u8F38", className: "text-red-400" },
      push: { label: "\u2796 \u8D70\u6C34", className: "border-yellow-400/30 bg-yellow-400/10 text-yellow-400" },
      pending: { label: "\u23F3 \u672A\u7D50\u7B97", className: "border-primary/30 bg-primary/10 text-primary" }
    };
  }
});

// shared/HomeQuiz.tsx
import { useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function quizResult([one, two, three]) {
  let type = two === 0 ? "\u56DE\u672C" : first[one];
  return { type, extra: three === 0 && type !== "\u624B\u7662" };
}
function copyType(type) {
  try {
    navigator.clipboard?.writeText(type).catch(() => {
    });
  } catch {
  }
}
function HomeQuiz() {
  let [answers, setAnswers] = useState([]), heading = useRef(null), step = answers.length, result = step === questions.length ? quizResult(answers) : null, changed = useRef(!1);
  useEffect(() => {
    changed.current && (changed.current = !1, heading.current?.focus({ preventScroll: !0 }), result && document.dispatchEvent(new CustomEvent("qm:quiz-complete", { detail: result.type })));
  }, [answers]);
  function choose(next) {
    changed.current = !0, setAnswers(next);
  }
  return /* @__PURE__ */ jsxs("section", { id: "test", "aria-labelledby": "quiz-title", children: [
    /* @__PURE__ */ jsxs("noscript", { children: [
      /* @__PURE__ */ jsx("style", { children: "#test .quiz73{display:none}" }),
      /* @__PURE__ */ jsx("a", { href: RECORD_LINE_URL, children: "\u52A0\u53D4 LINE\uFF0C\u50B3\u300C\u6E2C\u300D\uFF0C\u53D4\u7528 3 \u984C\u5E6B\u4F60\u770B\u3002" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "quiz73", children: [
      /* @__PURE__ */ jsxs("div", { className: "quizTop", children: [
        /* @__PURE__ */ jsx("h2", { id: "quiz-title", children: "3 \u984C\uFF0C\u770B\u4F60\u662F\u54EA\u4E00\u7A2E" }),
        !result && /* @__PURE__ */ jsxs("span", { children: [
          step + 1,
          " / 3"
        ] })
      ] }),
      result ? /* @__PURE__ */ jsxs("div", { className: "quizResult", children: [
        /* @__PURE__ */ jsxs("h3", { ref: heading, tabIndex: -1, children: [
          "\u4F60\u6BD4\u8F03\u63A5\u8FD1",
          result.type,
          "\u578B\u3002"
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          descriptions[result.type],
          result.extra && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("br", {}),
            "\u53E6\u5916\u4F60\u5E7E\u4E4E\u6BCF\u5929\u4E0B\uFF0C\u9084\u6709\u4E00\u9EDE\u624B\u7662\u3002"
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "\u9019\u4E00\u578B\u6700\u8A72\u5148\u6539\u7684 1 \u4EF6\u4E8B\uFF0C\u53D4\u5BEB\u597D\u4E86\u3002" }),
        /* @__PURE__ */ jsxs("a", { className: "join31", "data-line-slot": "home_hero", href: RECORD_LINE_URL, target: "_blank", rel: "noopener noreferrer", onClick: () => copyType(result.type), children: [
          "\u8907\u88FD\u300C",
          result.type,
          "\u300D\uFF0C\u52A0\u53D4 LINE"
        ] }),
        /* @__PURE__ */ jsxs("small", { children: [
          "\u52A0\u597D\u53CB\u5F8C\uFF0C\u8CBC\u4E0A\u300C",
          result.type,
          "\u300D\u50B3\u7D66\u53D4\u3002\u514D\u8CBB\uFF0C\u4E0D\u7528\u5148\u5165\u7FA4\u3002"
        ] }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => choose([]), children: "\u91CD\u65B0\u6E2C\u4E00\u6B21" })
      ] }) : /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { ref: heading, tabIndex: -1, children: questions[step][0] }),
        /* @__PURE__ */ jsx("div", { className: "quizChoices", children: questions[step].slice(1).map((label, i) => /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => choose([...answers, i]), children: [
          /* @__PURE__ */ jsx("b", { children: "ABCD"[i] }),
          " ",
          label
        ] }, label)) })
      ] }, step)
    ] })
  ] });
}
var questions, descriptions, first, init_HomeQuiz = __esm({
  "shared/HomeQuiz.tsx"() {
    "use strict";
    init_publicRecord();
    questions = [
      ["\u4F60\u6700\u5E38\u600E\u9EBC\u9078\u5834\uFF1F", "\u770B\u7403\u661F\u3001\u770B\u5F37\u968A", "\u770B\u5225\u4EBA\u63A8\u4EC0\u9EBC", "\u770B\u8CE0\u7387\uFF0C\u60F3\u4E32\u9AD8\u4E00\u9EDE", "\u6709\u6BD4\u8CFD\u5C31\u60F3\u4E0B"],
      ["\u8F38\u4E86\u4E00\u5F35\u4E4B\u5F8C\uFF0C\u4F60\u901A\u5E38\uFF1F", "\u7576\u5929\u518D\u4E0B\u4E00\u5F35\u8FFD\u56DE\u4F86", "\u9694\u5929\u518D\u8AAA", "\u5148\u505C\u5E7E\u5929"],
      ["\u4F60\u4E00\u9031\u5927\u6982\u4E0B\u5E7E\u5929\uFF1F", "\u5E7E\u4E4E\u6BCF\u5929", "3\u30014 \u5929", "\u6709\u628A\u63E1\u624D\u4E0B"]
    ], descriptions = {
      \u8FFD\u661F: "\u7403\u661F\u6703\u4E0D\u6703\u6253\uFF0C\u8DDF\u9019\u5F35\u6703\u4E0D\u6703\u904E\u662F\u5169\u4EF6\u4E8B\u3002\u8D8A\u7D05\u7684\u90A3\u4E00\u908A\uFF0C\u901A\u5E38\u958B\u5F97\u8D8A\u8CB4\u3002",
      \u56DE\u672C: "\u4F60\u770B\u7403\u4E0D\u4E00\u5B9A\u5DEE\u3002\u9322\u662F\u8F38\u5728\u8F38\u4E86\u4E4B\u5F8C\u90A3\u4E00\u5F35\uFF0C\u56E0\u70BA\u90A3\u5F35\u662F\u7528\u5FC3\u60C5\u9078\u7684\u3002",
      \u8DDF\u55AE: "\u5225\u4EBA\u63A8\u7684\u4E0D\u4E00\u5B9A\u932F\u3002\u53EF\u662F\u8F38\u4E86\u4F60\u8B1B\u4E0D\u51FA\u8F38\u5728\u54EA\uFF0C\u4E0B\u4E00\u6B21\u9084\u662F\u7167\u8DDF\u3002",
      \u8CAA\u4E32: "\u55AE\u5834\u770B\u5C0D 3 \u6B21\u4E0D\u96E3\uFF0C3 \u5834\u540C\u6642\u90FD\u5C0D\u5F88\u96E3\u3002\u6BCF\u591A\u4E32 1 \u95DC\uFF0C\u5C31\u591A 1 \u500B\u6703\u6B7B\u7684\u5730\u65B9\u3002",
      \u624B\u7662: "\u4E0B\u5F97\u591A\uFF0C\u597D\u770B\u7684\u90A3\u5E7E\u5F35\u6703\u88AB\u786C\u6E4A\u7684\u62D6\u4E0B\u53BB\u3002"
    }, first = ["\u8FFD\u661F", "\u8DDF\u55AE", "\u8CAA\u4E32", "\u624B\u7662"];
  }
});

// shared/Knowledge.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Directory({ suffix = "" } = {}) {
  return /* @__PURE__ */ jsx2("nav", { className: "ks-topics", "aria-label": "\u77E5\u8B58\u5C08\u6B04\u5206\u985E", children: Object.entries(subjects).map(([key2, label]) => /* @__PURE__ */ jsxs2("a", { href: "/articles/" + key2 + suffix, children: [
    label,
    /* @__PURE__ */ jsx2("span", { "aria-hidden": "true", children: "\u2197" })
  ] }, key2)) });
}
function Play() {
  return /* @__PURE__ */ jsxs2("svg", { className: "ks-play", "aria-hidden": "true", viewBox: "0 0 210 112", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [
    /* @__PURE__ */ jsxs2("g", { opacity: ".48", children: [
      /* @__PURE__ */ jsx2("path", { d: "M5 8H205V104H5ZM76 8V59H134V8M88 8V59M122 8V59M94 21H116" }),
      /* @__PURE__ */ jsx2("circle", { cx: "105", cy: "27", r: "5" }),
      /* @__PURE__ */ jsx2("circle", { cx: "105", cy: "59", r: "17" }),
      /* @__PURE__ */ jsx2("path", { d: "M18 8V38Q105 150 192 38V8" })
    ] }),
    /* @__PURE__ */ jsxs2("g", { stroke: "#ff9654", strokeWidth: "2.5", children: [
      /* @__PURE__ */ jsx2("circle", { cx: "40", cy: "32", r: "6" }),
      /* @__PURE__ */ jsx2("circle", { cx: "163", cy: "76", r: "6" }),
      /* @__PURE__ */ jsx2("path", { d: "M48 35Q60 96 116 77", strokeDasharray: "5 5" }),
      /* @__PURE__ */ jsx2("path", { d: "M107 72L117 77L112 87M154 70Q134 55 151 30M140 34L152 29L154 41" })
    ] }),
    /* @__PURE__ */ jsx2("path", { stroke: "#f3ebdb", strokeWidth: "2.5", d: "M69 41l10 10m-10 0 10-10M117 39l10 10m-10 0 10-10M83 84l10 10m-10 0 10-10" })
  ] });
}
function Knowledge({ stories }) {
  return /* @__PURE__ */ jsxs2("section", { className: "ks", "aria-labelledby": "ks-title", children: [
    /* @__PURE__ */ jsxs2("div", { className: "ks-heading", children: [
      /* @__PURE__ */ jsx2("div", { children: /* @__PURE__ */ jsxs2("h2", { id: "ks-title", children: [
        "\u6372\u6BDB\u53D4",
        /* @__PURE__ */ jsx2("span", { children: "\u77E5\u8B58\u5C08\u6B04" })
      ] }) }),
      /* @__PURE__ */ jsx2("a", { className: "ks-all", href: "/articles?kind=learn#columns", children: "\u63A2\u7D22\u6240\u6709\u5C08\u6B04 \u2192" })
    ] }),
    /* @__PURE__ */ jsx2(Directory, {}),
    stories.length > 0 && /* @__PURE__ */ jsx2("div", { className: "ks-edition", "data-count": stories.length, children: stories.map((story, i) => /* @__PURE__ */ jsxs2("a", { className: "ks-story", href: story.path, children: [
      /* @__PURE__ */ jsxs2("div", { className: "ks-label", children: [
        /* @__PURE__ */ jsx2("span", { children: subjects[story.category] }),
        /* @__PURE__ */ jsxs2("small", { children: [
          story.date,
          " \xB7 \u7D04 ",
          story.minutes,
          " \u5206\u9418"
        ] })
      ] }),
      /* @__PURE__ */ jsx2("h3", { children: story.title }),
      story.lead && /* @__PURE__ */ jsx2("p", { children: story.lead }),
      /* @__PURE__ */ jsxs2("span", { className: "ks-read", children: [
        "\u95B1\u8B80\u5168\u6587 ",
        /* @__PURE__ */ jsx2("span", { "aria-hidden": "true", children: "\u2197" })
      ] }),
      i === 0 && /* @__PURE__ */ jsx2(Play, {})
    ] }, story.path)) })
  ] });
}
var subjects, init_Knowledge = __esm({
  "shared/Knowledge.tsx"() {
    "use strict";
    subjects = {
      review: "\u8CFD\u5F8C\u6DF1\u5EA6\u6AA2\u8A0E",
      metrics: "\u7C43\u7403\u9032\u968E\u6578\u64DA",
      tactics: "\u7403\u968A\u653B\u9632\u5206\u6790",
      injuries: "NBA \u50B7\u5175\u7814\u7A76\u5BA4",
      bullpen: "\u6295\u624B\u8207\u725B\u68DA\u5206\u6790",
      classroom: "\u7D50\u69CB\u5B78\u6559\u5BA4"
    };
  }
});

// shared/reader/reader.mjs
function validDay(v) {
  if (typeof v != "string" || !dayPattern.test(v)) return !1;
  let t2 = Date.parse(v + "T00:00:00Z");
  return Number.isFinite(t2) && new Date(t2).toISOString().slice(0, 10) === v;
}
function taipeiDay(instant) {
  return typeof instant != "string" || !validDay(instant.slice(0, 10)) || !/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(instant) || !Number.isFinite(Date.parse(instant)) ? "" : new Date(Date.parse(instant) + 288e5).toISOString().slice(0, 10);
}
function titleTokens(value) {
  return clean(value).normalize("NFKC").toLowerCase().replace(/[\s｜|:：·／/—–-]+/gu, "");
}
function dropPrefix(s, title) {
  if (!title) return s;
  let key2 = titleTokens(title);
  if (!key2) return s;
  let strip = /^[\s｜|:：·／/—–-]+/u;
  for (let i = 0; i < 3; i++) {
    if (s.startsWith(title)) {
      let rest = s.slice(title.length);
      if (rest && !strip.test(rest)) break;
      s = rest.replace(strip, "");
      continue;
    }
    let joined = "", end = 0;
    for (let c of s)
      if (joined += titleTokens(c), end += c.length, joined.length >= key2.length || !key2.startsWith(joined)) break;
    if (joined !== key2) break;
    let after = s.slice(end);
    if (after && !strip.test(after)) break;
    s = after.replace(strip, "");
  }
  return s;
}
function leadText(title, description, body = "", limit = 80) {
  title = clean(title);
  for (let raw of [description, ...typeof body == "string" ? body.split(/\r?\n/) : []]) {
    let s = dropPrefix(clean(raw), title);
    if (!s || title && s.startsWith(title) || s.startsWith("#") || /https?:\/\/|[<>]/i.test(s) || s === title) continue;
    let chunks = s.match(/[^。！？!?]*[。！？!?]+[」』”’）】]*/gu) || [], result = "";
    for (let chunk of chunks)
      if (lengthOf(result + chunk) > limit || (result += chunk, lengthOf(result.trim()) >= 14)) break;
    if (result && !/[⋯…]|\.{3}/.test(result) && ["\u300C\u300D", "\u300E\u300F", "\uFF08\uFF09", "\u201C\u201D"].every((p) => result.split(p[0]).length === result.split(p[1]).length)) {
      let head = titleTokens(title);
      if (head && titleTokens(result).startsWith(head)) continue;
      if (clean(result) !== title) return clean(result);
    }
  }
  return "";
}
function splitHeading(title) {
  let m = clean(title).match(/^(\d{4}-\d\d-\d\d)\s+(NBA|MLB|NPB|WNBA|Soccer|Other)\s*｜\s*(.+?)\s+(?:vs\.?|@)\s+(.+?)\s+賽事分析$/i);
  return m && validDay(m[1]) ? { date: m[1], league: m[2], away: m[3].trim(), home: m[4].trim() } : null;
}
function storyView(row2) {
  if (!trusted(row2) || !publicPath(row2.path) || !clean(row2.title) || !clean(row2.body)) return null;
  let isNote = row2.path.startsWith("/articles/g-"), match = isNote ? null : splitHeading(row2.title), stamp3 = taipeiDay(row2.publishedAt), created = taipeiDay(row2.createdAt), game = validDay(row2.gameDayTW) ? row2.gameDayTW : match?.date || "";
  return match && match.date !== game ? null : Object.freeze({
    path: row2.path,
    title: clean(row2.title),
    league: clean(row2.section) || match?.league || "",
    match,
    gameDay: game,
    isNote,
    stamp: stamp3,
    created: stamp3 ? "" : created,
    lead: leadText(row2.title, row2.description, row2.body)
  });
}
function dateCaption(v) {
  return !v.isNote && v.gameDay ? "\u6BD4\u8CFD\u65E5 " + v.gameDay.replaceAll("-", "/") : v.stamp ? "\u767C\u8868 " + v.stamp.replaceAll("-", "/") : v.created ? "\u5EFA\u6A94 " + v.created.replaceAll("-", "/") : "";
}
function listViews(rows) {
  let seen = /* @__PURE__ */ new Set(), out = [];
  for (let r of rows || []) {
    let v = storyView(r);
    v && !seen.has(v.path) && (out.push(v), seen.add(v.path));
  }
  return out;
}
function feature(views2, nowISO) {
  let tw = taipeiDay(nowISO), v = views2.find((x) => !x.isNote && x.gameDay && x.gameDay === tw) || views2.find((x) => !x.isNote);
  return v ? { v, label: tw && tw === v.gameDay ? "\u4ECA\u65E5\u8CFD\u4E8B\u5206\u6790" : "\u6700\u8FD1\u7684\u516C\u958B\u5206\u6790" } : null;
}
function availableTopics(counts = {}, active = "") {
  return categories.filter(([key2]) => !key2 || key2 === active || counts?.[key2] !== 0).map(([key2, label]) => ({ key: key2, label, path: key2 ? "/articles/" + key2 : "/articles", selected: key2 === active }));
}
var clean, lengthOf, dayPattern, publicPath, recordPath, trusted, categories, copy, init_reader = __esm({
  "shared/reader/reader.mjs"() {
    "use strict";
    clean = (s) => typeof s == "string" ? s.replace(/\s+/gu, " ").trim() : "", lengthOf = (s) => Array.from(s).length, dayPattern = /^\d{4}-\d{2}-\d{2}$/;
    publicPath = (path4) => typeof path4 == "string" && /^\/articles\/[pg]-[1-9]\d*$/.test(path4), recordPath = (path4) => publicPath(path4) && path4.startsWith("/articles/p-"), trusted = (r) => !!r && r.allowedByServer === !0 && r.published === !0 && r.isPublic === !0 && r.isTest === !1 && r.withdrawn === !1;
    categories = [
      ["", "\u5168\u90E8"],
      ["nba", "NBA"],
      ["mlb", "MLB"],
      ["npb", "NPB"],
      ["wnba", "WNBA"],
      ["football", "\u8DB3\u7403"],
      ["analysis", "\u7D9C\u5408\u5206\u6790"],
      ["classroom", "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78\u6559\u5BA4"],
      ["injuries", "NBA\u50B7\u5175\u7814\u7A76\u5BA4"],
      ["tactics", "\u7403\u968A\u653B\u9632\u5206\u6790"],
      ["bullpen", "\u68D2\u7403\u6295\u624B\u8207\u725B\u68DA\u7814\u7A76"],
      ["review", "\u8CFD\u5F8C\u6AA2\u8A0E"],
      ["metrics", "\u7C43\u7403\u9032\u968E\u6578\u64DA\u6559\u5B78"]
    ];
    copy = {
      about: "\u770B\u7C43\u7403\uFF0C\u53D4\u611B\u770B\u6559\u7DF4\u558A\u5B8C\u66AB\u505C\uFF0C\u7B2C\u4E00\u7403\u4EA4\u5230\u8AB0\u624B\u4E0A\u3002\u770B\u68D2\u7403\uFF0C\u6703\u591A\u7784\u4E00\u773C\u63DB\u6295\u7684\u6642\u5019\uFF0C\u58D8\u5305\u4E0A\u9084\u7AD9\u8457\u8AB0\u3002\u9019\u5169\u4EF6\u4E8B\uFF0C\u5149\u770B\u7D42\u5834\u6BD4\u6578\u90FD\u770B\u4E0D\u5230\u3002",
      questions: [
        ["\u7B2C\u4E00\u6B21\u4F86\uFF0C\u54EA\u4E9B\u5167\u5BB9\u53EF\u4EE5\u770B\uFF1F", "\u516C\u958B\u5206\u6790\u548C\u6230\u7E3E\u4E0D\u7528\u52A0\u597D\u53CB\u5C31\u80FD\u770B\u3002\u5148\u6311\u4E00\u5834\u4F60\u770B\u904E\u7684\u6BD4\u8CFD\u8B80\u539F\u6587\uFF0C\u518D\u5C0D\u7167\u8CFD\u679C\u3002\u53D4\u6703\u770B\u8CFD\u7A0B\u6C7A\u5B9A\u66F4\u65B0\u54EA\u4E9B\u5834\u6B21\uFF0C\u6703\u54E1\u53E6\u6709\u81E8\u5834\u88DC\u5145\u8207\u8FFD\u8E64\u3002\u52A0 LINE \u53EF\u4EE5\u8A62\u554F\u7D30\u7BC0\uFF0C\u7FA4\u7D44\u53EA\u958B\u653E\u7D66\u7B26\u5408\u8CC7\u683C\u7684\u5E73\u53F0\u6295\u6CE8\u6703\u54E1\u3002"],
        ["\u516C\u958B\u6230\u7E3E\u600E\u9EBC\u7B97\uFF1F", "\u5F9E 2026 \u5E74 10 \u6708 1 \u65E5\u8D77\uFF0C\u4F9D\u53F0\u7063\u6BD4\u8CFD\u65E5\u5217\u51FA\u516C\u958B\u63A8\u85A6\u3002\u672A\u7D50\u7B97\u6703\u53E6\u5916\u6A19\u793A\uFF0C\u975E\u516C\u958B\u5167\u5BB9\u3001\u6E2C\u8A66\u7A3F\u3001\u77E5\u8B58\u6559\u5B78\u548C\u8CFD\u5F8C\u6AA2\u8A0E\u90FD\u4E0D\u8A08\u5165\u3002\u6709\u4E9B\u5834\u6B21\u53EA\u7559\u6230\u7E3E\uFF0C\u6C92\u6709\u8CFD\u524D\u539F\u6587\u3002\u6B77\u53F2\u7D50\u679C\u4E0D\u4FDD\u8B49\u672A\u4F86\u8868\u73FE\u3002"],
        ["\u600E\u9EBC\u6838\u5C0D\u65E5\u671F\u3001\u4F86\u6E90\u8207\u66F4\u6B63\uFF1F", "\u6BD4\u8CFD\u65E5\u4EE5\u53F0\u7063\u6642\u9593\u70BA\u6E96\uFF0C\u767C\u8868\u65E5\u662F\u6587\u7AE0\u516C\u958B\u6642\u9593\uFF0C\u820A\u6587\u82E5\u53EA\u67E5\u5F97\u5230\u5EFA\u6A94\u65E5\u5C31\u6A19\u793A\u539F\u59CB\u5EFA\u6A94\u3002\u6BD4\u5206\u8207\u6578\u64DA\u67E5\u806F\u76DF\u7D00\u9304\uFF0C\u50B7\u5175\u8207\u51FA\u8CFD\u72C0\u614B\u67E5\u7403\u968A\u516C\u544A\u3002\u767C\u73FE\u51FA\u5165\uFF0C\u8ACB\u7528 LINE \u50B3\u6587\u7AE0\u7DB2\u5740\u548C\u6BB5\u843D\u7D66\u53D4\u3002\u66F4\u6B63\u6703\u8A3B\u660E\u65E5\u671F\u3001\u539F\u56E0\u8207\u4F86\u6E90\uFF0C\u8CFD\u5F8C\u6AA2\u8A0E\u53E6\u5916\u5BEB\u3002"]
      ]
    };
  }
});

// shared/reader/views.mjs
function views(h) {
  let box = (c, ...a) => h("div", { className: c }, ...a), tag = (s) => h("span", { className: "qm-tag" }, s);
  function Match2({ away, home, joiner = " vs " }) {
    let span = (cls, ...children) => h("span", { className: cls }, ...children), widest = Math.max([...away].length, [...home].length), size = widest >= 10 ? " qm-match-xl" : widest >= 8 ? " qm-match-long" : "";
    return span(
      "qm-match" + size,
      span("qm-team", away),
      " ",
      span("qm-rival", span("qm-vs", joiner.trim()), " ", span("qm-team", home))
    );
  }
  function Teams({ v }) {
    return v.match ? Match2(v.match) : v.title;
  }
  function Lead2({ items, nowISO, art = null }) {
    let current = feature(items, nowISO);
    if (!current) return h(
      "section",
      { id: "hero", className: "qm-empty" },
      h("h1", null, "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78"),
      h("p", null, "\u8CFD\u524D\uFF0C\u53D4\u628A\u770B\u6CD5\u5BEB\u4E0B\u4F86\u3002\u6253\u5B8C\u4E86\uFF0C\u54B1\u5011\u6311\u5E7E\u7403\u56DE\u4F86\u770B\u3002"),
      h("a", { href: "/articles" }, "\u770B\u5168\u90E8\u6587\u7AE0 \u2192")
    );
    let { v, label } = current;
    return h(
      "section",
      { id: "hero", className: art ? "qm-lead" : "qm-lead qm-no-art", "aria-labelledby": "qm-feature" },
      box(
        "qm-lead-main",
        box(
          "qm-kicker",
          tag(v.league || "\u6BD4\u8CFD"),
          h("span", null, label),
          v.gameDay ? h("time", { dateTime: v.gameDay }, v.gameDay.replaceAll("-", ".")) : null
        ),
        h("h1", { id: "qm-feature" }, Teams({ v })),
        v.lead ? h("p", { className: "qm-deck" }, v.lead) : null,
        box(
          "qm-cta",
          h("a", { className: "qm-primary", href: v.path }, "\u95B1\u8B80\u8CFD\u524D\u539F\u6587", h("span", { "aria-hidden": "true" }, " \u2197")),
          h("a", { className: "qm-secondary", href: "/record" }, "\u67E5\u516C\u958B\u7D00\u9304", h("span", { "aria-hidden": "true" }, " \u2192"))
        )
      ),
      art ? h("div", { className: "qm-art", "aria-hidden": "true" }, art) : null
    );
  }
  function Cards2({ items, empty = "\u9019\u500B\u5206\u985E\u9084\u6C92\u6709\u516C\u958B\u6587\u7AE0\u3002" }) {
    return items.length ? h("div", { className: "stories qm-stories" }, ...items.map((v) => v.fixture50 ? h(
      "a",
      { key: v.path, href: v.path, className: "qm-story", style: { height: "auto", overflowWrap: "anywhere" } },
      box("qm-kicker", tag(v.league), h("span", null, v.kick50 + " \u53F0\u7063\u6642\u9593"), tag(v.state50)),
      h("strong", { style: { display: "block", lineHeight: 1.6 } }, v.fixture50),
      h("h2", null, v.title),
      h("p", { style: { display: "block", maxHeight: "none" } }, v.lead),
      h("span", { className: "qm-tag" }, "\u95B1\u8B80\u516C\u958B\u5206\u6790 \u2192")
    ) : h(
      "a",
      { key: v.path, href: v.path, className: "qm-story", "aria-label": "\u95B1\u8B80 " + v.title },
      box("qm-kicker", tag(v.league || "\u6587\u7AE0"), h("span", null, dateCaption(v))),
      h("h2", null, Teams({ v })),
      v.lead ? h("p", null, v.lead) : null,
      h("span", { className: "qm-go", "aria-hidden": "true" }, "\u2197")
    ))) : box("qm-empty", h("p", null, empty), h("a", { href: "/articles" }, "\u56DE\u5168\u90E8\u6587\u7AE0 \u2192"));
  }
  function Topics2({ counts, active = "" }) {
    return h(
      "nav",
      { className: "topics qm-topics", "aria-label": "\u9078\u64C7\u6587\u7AE0\u5206\u985E" },
      ...availableTopics(counts, active).map((c) => h("a", { key: c.key, href: c.path, "aria-current": c.selected ? "page" : void 0 }, c.label))
    );
  }
  function Timeline2({ author, created, published, updated, tipoff }) {
    let stamp3 = (name, t2) => t2?.iso && t2?.label ? h("span", null, name + " ", h("time", { dateTime: t2.iso }, t2.label)) : null, hasPub = !!(published?.iso && published.label), first2 = hasPub ? published : created, changed = !!updated?.iso && Number.isFinite(Date.parse(updated.iso)) && (!first2?.iso || Date.parse(updated.iso) > Date.parse(first2.iso));
    return box(
      "author qm-time",
      author ? h("strong", { style: { display: "inline-flex", alignItems: "center", gap: 8 } }, h("img", { src: "/avatar-192.webp?v=35490c11f19e", alt: "", width: 32, height: 32, style: { borderRadius: "50%", objectFit: "cover" } }), author) : null,
      stamp3(hasPub ? "\u9996\u6B21\u767C\u8868" : "\u539F\u59CB\u5EFA\u6A94", first2),
      changed ? stamp3("\u5167\u5BB9\u66F4\u65B0", updated) : null,
      stamp3("\u53F0\u7063\u958B\u8CFD", tipoff)
    );
  }
  function StoryHeading2({ v }) {
    if (!v.match) return h("h1", { className: "qm-headline" }, v.title);
    let { away, home } = v.match, i = v.title.indexOf(away, v.title.indexOf("\uFF5C") + 1), j = v.title.indexOf(home, i + away.length);
    if (i < 0 || j < 0) return h("h1", { className: "qm-headline" }, v.title);
    let joiner = v.title.slice(i + away.length, j);
    return h(
      "h1",
      { className: "qm-headline qm-event-title" },
      h("span", { className: "qm-date-sport" }, v.title.slice(0, i)),
      Match2({ away, home, joiner }),
      h("span", { className: "qm-title-kind" }, v.title.slice(j + home.length))
    );
  }
  function Method2({ extraQuestions = [] } = {}) {
    return h(
      "section",
      { className: "qm-faq proof42" },
      h(
        "div",
        null,
        h("h2", null, "\u53D4\u4E0D\u6015\u4F60\u8CEA\u7591\uFF0C\u53CD\u800C\u5E0C\u671B\u4F60\u770B\u5F97\u61C2\u3002"),
        h("p", null, "\u4E00\u5834\u6BD4\u8CFD\uFF0C\u53D4\u6703\u544A\u8A34\u4F60\u81EA\u5DF1\u770B\u5230\u4E86\u4EC0\u9EBC\u3001\u70BA\u4EC0\u9EBC\u9019\u6A23\u5224\u65B7\uFF0C\u4E5F\u6703\u8AAA\u660E\u4EC0\u9EBC\u60C5\u6CC1\u4E0B\u539F\u672C\u7684\u770B\u6CD5\u53EF\u80FD\u4E0D\u6210\u7ACB\u3002"),
        h("p", null, "\u8CFD\u524D\u7684\u6587\u7AE0\u7559\u8457\uFF0C\u8CFD\u5F8C\u7684\u7D50\u679C\u516C\u958B\u3002\u770B\u5C0D\u4E86\u4E0D\u5FC5\u795E\u5316\uFF0C\u770B\u932F\u4E86\u4E5F\u4E0D\u7528\u627E\u85C9\u53E3\u3002"),
        h("p", null, "\u9019\u662F\u53D4\u5C0D\u81EA\u5DF1\u5206\u6790\u7684\u8981\u6C42\u3002"),
        h("nav", { "aria-label": "\u67E5\u95B1\u5206\u6790\u8207\u7D50\u679C" }, h("a", { href: "/articles?kind=games" }, "\u8CFD\u524D\u5206\u6790"), h("a", { href: "/record" }, "\u516C\u958B\u6230\u7E3E"), h("a", { href: "/articles/review" }, "\u8CFD\u5F8C\u6AA2\u8A0E"))
      ),
      h(
        "div",
        { id: "faq", className: "qm-questions" },
        h("h2", null, "\u5E38\u898B\u554F\u984C"),
        ...[...extraQuestions, ...copy.questions].map(([q, a]) => h(
          "details",
          { key: q },
          h("summary", null, q),
          h("p", null, extraQuestions.length && a.includes("\u6703\u54E1\u793E\u7FA4\u8AAA\u660E") ? a.split(/(會員社群說明)/).map((part) => part === "\u6703\u54E1\u793E\u7FA4\u8AAA\u660E" ? h("a", { key: part, href: "#community" }, part) : part) : a)
        ))
      )
    );
  }
  function Contact2({ contactLink }) {
    return h(
      "section",
      { id: "qm-contact", className: "qm-contact", "aria-label": "\u806F\u7D61\u65B9\u5F0F" },
      h(
        "div",
        null,
        h("h2", null, "\u60F3\u554F\u53D4\u54EA\u4E00\u7403\uFF1F"),
        h("p", null, "\u544A\u8A34\u53D4\u54EA\u4E00\u5834\u3001\u5269\u5E7E\u5206\u5E7E\u79D2\uFF0C\u6BD4\u50B3\u6574\u5834\u7CBE\u83EF\u597D\u627E\u591A\u4E86\u3002"),
        h("small", null, "\u52A0\u597D\u53CB\u65B9\u4FBF\u806F\u7D61\u3002\u7FA4\u7D44\u53EA\u958B\u653E\u7D66\u7B26\u5408\u8CC7\u683C\u7684\u5E73\u53F0\u6295\u6CE8\u6703\u54E1\u3002")
      ),
      contactLink || null
    );
  }
  function RecordSource2({ path: path4 }) {
    return recordPath(path4) ? h("a", { className: "qm-source", href: path4 }, "\u770B\u539F\u6587 \u2197") : h("span", { className: "qm-muted" }, "\u50C5\u7D00\u9304");
  }
  function RecordFilters2({ sports, values, onChange, onClear, count, error }) {
    let handle = (k) => (e) => onChange({ ...values, [k]: k === "withStory" ? e.target.checked : e.target.value });
    return h(
      "div",
      { className: "qm-filter", role: "group", "aria-label": "\u7BE9\u9078\u516C\u958B\u7D00\u9304" },
      h("label", { className: "qm-sport-filter" }, "\u8CFD\u4E8B", h(
        "select",
        { value: values.sport, onChange: handle("sport") },
        h("option", { value: "" }, "\u5168\u90E8"),
        ...sports.map((s) => h("option", { key: s, value: s }, s))
      )),
      ...["start", "end"].map((k, i) => h("label", { key: k, className: "qm-date-filter" }, i ? "\u8FC4\u65E5" : "\u8D77\u65E5", h("input", { type: "date", value: values[k], onChange: handle(k) }))),
      h("label", { className: "qm-story-only" }, h("input", { type: "checkbox", checked: values.withStory, onChange: handle("withStory") }), " \u53EA\u770B\u6709\u539F\u6587"),
      h("button", { type: "button", onClick: onClear }, "\u6E05\u9664\u7BE9\u9078"),
      h("span", { role: "status" }, error || "\u986F\u793A " + count + " \u7B46")
    );
  }
  function RecordSummary({ report }) {
    return !report || report.approvedForPublic !== !0 || !validDay(report.start) || !validDay(report.end) || report.start > report.end || typeof report.scope != "string" || !report.scope.trim() || !["settled", "pending", "push"].every((k) => Number.isSafeInteger(report[k]) && report[k] >= 0) ? null : h(
      "section",
      { className: "qm-summary", "aria-label": "\u539F\u7AD9\u7D71\u8A08\u7BC4\u570D" },
      h("p", null, "\u7D71\u8A08\u671F\u9593\u3000", report.start, " \uFF5E ", report.end, "\uFF08\u53F0\u7063\uFF09"),
      box("qm-kicker", ...["\u5DF2\u7D50\u7B97", "\u5F85\u7D50\u7B97", "\u8D70\u76E4"].map((x, i) => h("span", { key: x }, x + " ", h("strong", null, report[["settled", "pending", "push"][i]] + " \u7B46")))),
      h("p", null, report.scope)
    );
  }
  function ReviewLink({ current, related }) {
    if (![current, related].every((r) => trusted(r) && publicPath(r.path) && typeof r.body == "string" && r.body.trim() && r.verifiedMatch === !0 && typeof r.eventKey == "string" && r.eventKey.trim()) || current.eventKey !== related.eventKey) return null;
    let pair = (p, g) => recordPath(p.path) && g.path.startsWith("/articles/g-") && g.section === "\u8CFD\u5F8C\u6AA2\u8A0E";
    return !pair(current, related) && !pair(related, current) ? null : h("a", { className: "qm-source", href: related.path }, recordPath(related.path) ? "\u56DE\u770B\u8CFD\u524D\u539F\u6587 \u2192" : "\u63A5\u8457\u770B\u8CFD\u5F8C\u6AA2\u8A0E \u2192");
  }
  return { Match: Match2, Lead: Lead2, Cards: Cards2, Topics: Topics2, Timeline: Timeline2, StoryHeading: StoryHeading2, Method: Method2, Contact: Contact2, RecordSource: RecordSource2, RecordFilters: RecordFilters2, RecordSummary, ReviewLink };
}
var init_views = __esm({
  "shared/reader/views.mjs"() {
    "use strict";
    init_reader();
  }
});

// shared/Reader.tsx
import React2 from "react";
import { Fragment as Fragment2, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function LineMark() {
  return /* @__PURE__ */ jsx3("img", { width: "30", height: "30", src: "/LINE_Brand_icon.png", alt: "", decoding: "async", fetchPriority: "low" });
}
function Line({ track, home = !1, event = "hero_line_click" }) {
  return /* @__PURE__ */ jsxs3("a", { "data-qm-contact": "", "data-line-slot": "footer", className: "qm-line", href: RECORD_LINE_URL, target: "_blank", rel: "noopener noreferrer", onClick: () => track?.(event), children: [
    /* @__PURE__ */ jsx3(LineMark, {}),
    home ? "\u52A0\u53D4 LINE" : "\u52A0\u53D4 LINE\uFF0C\u67E5\u770B\u4ECA\u65E5\u516C\u63A8"
  ] });
}
function Mast({ track }) {
  let links = /* @__PURE__ */ jsxs3(Fragment2, { children: [
    /* @__PURE__ */ jsx3("a", { href: "/#recent", children: "\u6700\u65B0\u5206\u6790" }),
    /* @__PURE__ */ jsx3("a", { href: "/record", children: "\u516C\u958B\u6230\u7E3E" }),
    /* @__PURE__ */ jsx3("a", { href: "/#knowledge", children: "\u77E5\u8B58\u5C08\u6B04" }),
    /* @__PURE__ */ jsx3("a", { href: "/articles/review", children: "\u8CFD\u5F8C\u6AA2\u8A0E" }),
    /* @__PURE__ */ jsx3("a", { href: "/#method", children: "\u95DC\u65BC\u6372\u6BDB\u53D4" }),
    /* @__PURE__ */ jsx3("a", { href: "/articles", children: "\u6587\u7AE0\u4E2D\u5FC3" })
  ] });
  return /* @__PURE__ */ jsx3("header", { "data-qm-nav": "", className: "mast17", children: /* @__PURE__ */ jsxs3("div", { "data-qm-bar": "", children: [
    /* @__PURE__ */ jsxs3("a", { "data-qm-brand": "", href: "/", children: [
      /* @__PURE__ */ jsx3("img", { src: "/avatar-192.webp?v=35490c11f19e", width: "36", height: "36", alt: "\u6372\u6BDB\u53D4" }),
      "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78"
    ] }),
    /* @__PURE__ */ jsx3("nav", { "aria-label": "\u4E3B\u8981\u5C0E\u89BD", children: links }),
    /* @__PURE__ */ jsx3("a", { className: "find06", "aria-label": "\u7AD9\u5167\u641C\u5C0B", href: "/search", children: /* @__PURE__ */ jsxs3("svg", { width: "21", height: "21", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx3("circle", { cx: "10", cy: "10", r: "7" }),
      /* @__PURE__ */ jsx3("path", { d: "m15 15 6 6" })
    ] }) }),
    /* @__PURE__ */ jsxs3("a", { className: "navLine", href: RECORD_LINE_URL, "data-line-slot": "header", target: "_blank", rel: "noopener noreferrer", onClick: () => track?.("hero_line_click"), children: [
      /* @__PURE__ */ jsx3("i", { className: "uncle53", children: "\u52A0\u53D4 LINE" }),
      /* @__PURE__ */ jsx3("span", { children: "\u52A0 LINE\uFF5C\u4ECA\u65E5\u516C\u63A8" })
    ] }),
    /* @__PURE__ */ jsxs3("details", { onKeyDown: (e) => {
      e.key === "Escape" && (e.currentTarget.open = !1, e.currentTarget.querySelector("summary")?.focus());
    }, children: [
      /* @__PURE__ */ jsx3("summary", { "aria-label": "\u9078\u55AE", children: /* @__PURE__ */ jsx3("svg", { width: "23", height: "18", viewBox: "0 0 23 18", "aria-hidden": "true", children: /* @__PURE__ */ jsx3("path", { d: "M1 2H22M1 9H22M1 16H22", stroke: "currentColor", strokeWidth: "2" }) }) }),
      /* @__PURE__ */ jsxs3("nav", { "aria-label": "\u624B\u6A5F\u5C0E\u89BD", onClick: (e) => {
        e.target.closest("a") && e.currentTarget.closest("details")?.removeAttribute("open");
      }, children: [
        /* @__PURE__ */ jsx3("a", { href: "/", children: "\u9996\u9801" }),
        links
      ] })
    ] })
  ] }) });
}
function FiveTypes() {
  return /* @__PURE__ */ jsxs3("section", { className: "types69", "aria-labelledby": "types-heading", children: [
    /* @__PURE__ */ jsx3("h2", { id: "types-heading", children: "\u6709\u6C92\u6709\u770B\u5230\u81EA\u5DF1\uFF1F" }),
    /* @__PURE__ */ jsx3("ol", { className: "cases69", children: [
      ["\u8FFD\u661F\u578B", "\u300C\u67EF\u745E\u4ECA\u5929\u6709\u6253\uFF1F\u4E0B\u4E86\u3002\u300D\u5C0D\u624B\u662F\u8AB0\uFF0C\u6C92\u770B\u3002"],
      ["\u56DE\u672C\u578B", "\u65E9\u4E0A\u90A3\u5834\u8F38\u4E86\uFF0C\u4E2D\u5348\u9019\u5834\u76F4\u63A5\u52A0\u500D\u3002"],
      ["\u8DDF\u55AE\u578B", "\u7FA4\u88E1\u8AAA\u4EC0\u9EBC\u5C31\u4E0B\u4EC0\u9EBC\u3002\u8F38\u4E86\uFF0C\u9023\u8F38\u5728\u54EA\u90FD\u8B1B\u4E0D\u51FA\u4F86\u3002"],
      ["\u8CAA\u4E32\u578B", "\u524D 3 \u95DC\u90FD\u904E\uFF0C\u6B7B\u5728\u7B2C 4 \u95DC\u3002\u6BCF\u6B21\u90FD\u9019\u6A23\u3002"],
      ["\u624B\u7662\u578B", "\u4ECA\u5929\u6C92\u6709\u60F3\u4E0B\u7684\u6BD4\u8CFD\uFF0C\u7D50\u679C\u9084\u662F\u4E0B\u4E86 3 \u5834\u3002"]
    ].map(([title, body]) => /* @__PURE__ */ jsxs3("li", { children: [
      /* @__PURE__ */ jsx3("h3", { children: title }),
      /* @__PURE__ */ jsx3("p", { children: body })
    ] }, title)) }),
    /* @__PURE__ */ jsxs3("p", { children: [
      "\u53D4\u4E0D\u6703\u8DDF\u4F60\u8AAA\u54EA\u4E00\u5F35\u6703\u904E\uFF0C\u9019\u7A2E\u8A71\u4F60\u807D\u5F97\u5920\u591A\u4E86\u3002",
      /* @__PURE__ */ jsx3("br", {}),
      "\u53D4\u53EA\u8DDF\u4F60\u8AAA\uFF0C\u4F60\u7684\u9322\u90FD\u8F38\u5728\u54EA\u3002"
    ] }),
    /* @__PURE__ */ jsxs3("ol", { className: "steps69", children: [
      /* @__PURE__ */ jsx3("li", { children: "\u9EDE 3 \u984C\uFF0C\u7576\u5834\u770B\u4F60\u662F\u54EA\u4E00\u7A2E" }),
      /* @__PURE__ */ jsx3("li", { children: "\u52A0\u53D4 LINE\uFF0C\u50B3\u4F60\u90A3\u4E00\u578B\u7684\u540D\u5B57" }),
      /* @__PURE__ */ jsx3("li", { children: "\u53D4\u56DE\u4F60\u9019\u4E00\u578B\u5148\u6539\u54EA\u4E00\u4EF6\u4E8B" })
    ] }),
    /* @__PURE__ */ jsx3("a", { className: "join31", href: "#test", children: testLabel })
  ] });
}
function Front({ items, track, stories = [], reviews = [], children }) {
  return /* @__PURE__ */ jsxs3("div", { "data-qm-reader": "", "data-qm-safe": "", className: "brand17 home69", children: [
    /* @__PURE__ */ jsx3(Mast, { track }),
    /* @__PURE__ */ jsxs3("main", { children: [
      /* @__PURE__ */ jsxs3("div", { className: "spread06", children: [
        /* @__PURE__ */ jsxs3("section", { id: "hero", className: "hero06", children: [
          /* @__PURE__ */ jsx3("img", { src: "/ball-v06.webp", srcSet: "/ball-sm-v06.webp 800w, /ball-v06.webp 941w", sizes: "(min-width:768px) min(46vw, 610px), 90vw", width: "941", height: "1672", fetchPriority: "high", alt: "\u7403\u5834\u4E0A\u7684\u7C43\u7403" }),
          /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsx3("span", { className: "name06", children: "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78" }),
            /* @__PURE__ */ jsxs3("h1", { children: [
              "\u53D4\u770B\u7403 25 \u5E74\uFF0C",
              /* @__PURE__ */ jsx3("em", { children: "\u8F38\u9322\u7684\u4EBA\u5C31 5 \u7A2E\u3002" })
            ] }),
            /* @__PURE__ */ jsx3("p", { children: "\u4F60\u662F\u54EA\u4E00\u7A2E\uFF1F\u9EDE 3 \u984C\u5C31\u77E5\u9053\uFF0C\u4E0D\u7528\u767B\u5165\uFF0C\u4E0D\u7528\u5148\u52A0\u597D\u53CB\u3002" }),
            /* @__PURE__ */ jsxs3("div", { className: "clubActions", children: [
              /* @__PURE__ */ jsx3("a", { className: "join31", href: "#test", children: testLabel }),
              /* @__PURE__ */ jsx3("small", { children: "\u5728\u9019\u4E00\u9801\u5C31\u80FD\u6E2C\u3002\u514D\u8CBB\u3002" }),
              /* @__PURE__ */ jsx3("a", { href: "#recent", onClick: () => track?.("hero_public_analysis_click"), children: "\u770B\u4ECA\u5929\u5F71\u7247\u8B1B\u7684\u6BD4\u8CFD \u2193" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx3(HomeQuiz, {}),
        /* @__PURE__ */ jsx3(FiveTypes, {}),
        /* @__PURE__ */ jsxs3("nav", { className: "quick06", "aria-label": "\u9996\u9801\u5FEB\u901F\u5165\u53E3", children: [
          /* @__PURE__ */ jsx3("a", { href: "#recent", children: "\u6700\u65B0\u5206\u6790" }),
          /* @__PURE__ */ jsx3("a", { href: "#stats", children: "\u8FD1\u671F\u6230\u7E3E" }),
          /* @__PURE__ */ jsx3("a", { href: "#knowledge", children: "\u77E5\u8B58\u5C08\u6B04" })
        ] }),
        /* @__PURE__ */ jsxs3("section", { id: "recent", children: [
          /* @__PURE__ */ jsxs3("div", { className: "head17", id: "picks", children: [
            /* @__PURE__ */ jsx3("h2", { children: "\u6700\u65B0\u8CFD\u4E8B\u5206\u6790" }),
            /* @__PURE__ */ jsx3("a", { href: "/articles?kind=games", children: "\u5168\u90E8\u5206\u6790 \u2192" })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "fixtures06", children: [
            !items.length && /* @__PURE__ */ jsx3("p", { children: "\u76EE\u524D\u5C1A\u7121\u516C\u958B\u5206\u6790\u3002" }),
            items.map((v) => /* @__PURE__ */ jsxs3("a", { href: v.path, children: [
              /* @__PURE__ */ jsxs3("div", { className: "matchMeta", children: [
                /* @__PURE__ */ jsx3("strong", { children: v.league }),
                /* @__PURE__ */ jsxs3("time", { dateTime: v.gameDay, children: [
                  v.gameDay,
                  v.clock && " " + v.clock + " \u53F0\u7063\u6642\u9593"
                ] }),
                /* @__PURE__ */ jsx3("span", { children: v.state ?? "\u5F85\u7D50\u7B97" })
              ] }),
              /* @__PURE__ */ jsx3("h3", { children: v.fixture50 || (v.match ? /* @__PURE__ */ jsx3(Match, { ...v.match }) : v.title) }),
              v.fixture50 && /* @__PURE__ */ jsx3("strong", { style: { fontSize: "1rem", lineHeight: 1.55, marginBottom: 4, overflowWrap: "anywhere" }, children: v.title }),
              v.lead && /* @__PURE__ */ jsx3("p", { children: v.lead }),
              /* @__PURE__ */ jsx3("b", { children: v.locked ? "\u95B1\u8B80\u516C\u958B\u5206\u6790 \u2192" : "\u95B1\u8B80\u5B8C\u6574\u5206\u6790 \u2192" })
            ] }, v.path))
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "inviteRow", style: { marginTop: "1rem", flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsx3("a", { className: "join31", href: "#test", children: testLabel }),
            /* @__PURE__ */ jsx3("small", { children: "\u770B\u5B8C\u5206\u6790\uFF0C\u9806\u4FBF\u6E2C\u4E00\u4E0B\u4F60\u662F\u54EA\u4E00\u7A2E\u30023 \u984C\uFF0C\u5728\u9019\u4E00\u9801\u5C31\u80FD\u6E2C\u3002" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "qm-wrap", children: [
        children,
        /* @__PURE__ */ jsx3("div", { id: "knowledge", children: /* @__PURE__ */ jsx3(Knowledge, { stories }) }),
        reviews.length > 0 && /* @__PURE__ */ jsxs3("section", { id: "reviews", children: [
          /* @__PURE__ */ jsxs3("div", { className: "head17", children: [
            /* @__PURE__ */ jsx3("h2", { children: "\u6700\u65B0\u8CFD\u5F8C\u6AA2\u8A0E" }),
            /* @__PURE__ */ jsx3("a", { href: "/articles/review", children: "\u5168\u90E8\u6AA2\u8A0E \u2192" })
          ] }),
          reviews.map((r) => /* @__PURE__ */ jsxs3("a", { href: r.path, className: "review14", children: [
            /* @__PURE__ */ jsxs3("small", { children: [
              "\u8CFD\u5F8C\u6AA2\u8A0E \xB7 ",
              r.date,
              " \xB7 \u7D04 ",
              r.minutes,
              " \u5206\u9418"
            ] }),
            /* @__PURE__ */ jsx3("h3", { children: r.title }),
            /* @__PURE__ */ jsx3("p", { children: r.lead }),
            /* @__PURE__ */ jsx3("b", { children: "\u95B1\u8B80\u6AA2\u8A0E \u2192" })
          ] }, r.path))
        ] }),
        /* @__PURE__ */ jsxs3("section", { id: "method", className: "profile42", children: [
          /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsxs3("div", { className: "author42", children: [
              /* @__PURE__ */ jsx3(Portrait, {}),
              /* @__PURE__ */ jsx3("h2", { children: "\u95DC\u65BC\u6372\u6BDB\u53D4" })
            ] }),
            /* @__PURE__ */ jsx3("p", { children: "\u540C\u4E00\u5834\u6BD4\u8CFD\uFF0C\u70BA\u4EC0\u9EBC\u76E4\u53E3\u6703\u958B\u5728\u9019\u500B\u4F4D\u7F6E\uFF1F\u70BA\u4EC0\u9EBC\u6D88\u606F\u51FA\u4F86\u4E86\uFF0C\u76E4\u53E3\u537B\u6C92\u6709\u7167\u8457\u9810\u671F\u8D70\uFF1F" }),
            /* @__PURE__ */ jsx3("p", { children: "\u9019\u4E9B\u5E74\uFF0C\u53D4\u7814\u7A76\u7684\u5F9E\u4F86\u4E0D\u53EA\u662F\u8AB0\u5F37\u8AB0\u5F31\uFF0C\u800C\u662F\u7403\u5834\u4E0A\u7684\u689D\u4EF6\uFF0C\u5982\u4F55\u53CD\u6620\u5728\u76E4\u53E3\u7684\u5B9A\u50F9\u8207\u8B8A\u5316\u4E0A\u3002" }),
            /* @__PURE__ */ jsx3("p", { children: "\u6211\u770B\u7403\uFF0C\u4E5F\u770B\u76E4\uFF0C\u7B97\u4E00\u7B9725\u5E74\u4E86\u3002" }),
            /* @__PURE__ */ jsxs3("details", { children: [
              /* @__PURE__ */ jsx3("summary", { children: "\u9019\u5957\u7D50\u69CB\u5B78\uFF0C\u53D4\u662F\u600E\u9EBC\u6478\u7D22\u51FA\u4F86\u7684\uFF1F" }),
              /* @__PURE__ */ jsx3("p", { children: "\u901925\u5E74\uFF0C\u53D4\u770B\u904E\u4E0D\u5C11\u7D19\u9762\u5BE6\u529B\u5DEE\u5F88\u591A\uFF0C\u6700\u5F8C\u537B\u6253\u5F97\u96E3\u5206\u96E3\u89E3\u7684\u6BD4\u8CFD\u3002\u4E5F\u770B\u904E\u50B7\u5175\u6D88\u606F\u4E00\u51FA\u4F86\uFF0C\u5927\u5BB6\u90FD\u6025\u8457\u5F80\u540C\u4E00\u500B\u65B9\u5411\u770B\uFF0C\u4F46\u76E4\u53E3\u7684\u53CD\u61C9\u537B\u6C92\u6709\u60F3\u50CF\u4E2D\u7C21\u55AE\u3002" }),
              /* @__PURE__ */ jsx3("p", { children: "\u4EE5\u524D\u78B0\u5230\u770B\u4E0D\u61C2\u7684\u6BD4\u8CFD\uFF0C\u53D4\u6703\u56DE\u982D\u7FFB\u6578\u64DA\u3001\u770B\u6BD4\u8CFD\u3001\u5C0D\u7167\u76E4\u53E3\u3002\u770B\u4E45\u4E86\uFF0C\u6162\u6162\u6574\u7406\u51FA\u4E00\u5957\u81EA\u5DF1\u7684\u5224\u65B7\u65B9\u5F0F\u3002" }),
              /* @__PURE__ */ jsx3("p", { children: "\u9019\u5C31\u662F\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78\u3002" }),
              /* @__PURE__ */ jsx3("p", { children: "\u53D4\u7814\u7A76\u4E00\u5834\u6BD4\u8CFD\uFF0C\u4E0D\u6703\u53EA\u770B\u6700\u8FD1\u8D0F\u4E86\u5E7E\u5834\u3001\u8F38\u4E86\u5E7E\u5834\u3002\u7403\u968A\u7684\u8F2A\u63DB\u600E\u9EBC\u5B89\u6392\u3001\u653B\u9632\u7BC0\u594F\u6709\u6C92\u6709\u6539\u8B8A\u3001\u4E3B\u529B\u7F3A\u5E2D\u5F8C\u7403\u6B0A\u4EA4\u7D66\u8AB0\uFF0C\u9019\u4E9B\u90FD\u53EF\u80FD\u5F71\u97FF\u4E00\u5834\u6BD4\u8CFD\u7684\u8D70\u5411\u3002" }),
              /* @__PURE__ */ jsx3("p", { children: "\u56DE\u5230\u76E4\u53E3\uFF0C\u53D4\u9084\u6703\u554F\uFF0C\u70BA\u4EC0\u9EBC\u521D\u76E4\u6703\u958B\u5728\u9019\u500B\u4F4D\u7F6E\uFF1F\u5F8C\u7E8C\u7684\u8ABF\u6574\uFF0C\u6709\u6C92\u6709\u65B0\u7684\u8CC7\u8A0A\u53EF\u4EE5\u89E3\u91CB\uFF1F\u5E02\u5834\u5C0D\u9019\u5834\u6BD4\u8CFD\u7684\u9810\u671F\uFF0C\u662F\u5426\u548C\u7403\u5834\u4E0A\u53EF\u80FD\u767C\u751F\u7684\u60C5\u6CC1\u4E00\u81F4\uFF1F" }),
              /* @__PURE__ */ jsx3("p", { children: "\u53D4\u6C92\u6709\u8FA6\u6CD5\u77E5\u9053\u6BCF\u4E00\u5BB6\u838A\u5BB6\u7684\u5167\u90E8\u60F3\u6CD5\uFF0C\u6240\u4EE5\u80FD\u67E5\u8B49\u7684\u5C31\u67E5\u8B49\uFF0C\u9700\u8981\u63A8\u8AD6\u7684\u5C31\u8AAA\u6E05\u695A\u662F\u63A8\u8AD6\u3002" }),
              /* @__PURE__ */ jsx3("p", { children: "\u770B\u740325\u5E74\uFF0C\u4E0D\u4EE3\u8868\u6BCF\u4E00\u5834\u90FD\u80FD\u770B\u5C0D\u3002" }),
              /* @__PURE__ */ jsx3("p", { children: "\u4F46\u81F3\u5C11\uFF0C\u53D4\u77E5\u9053\u81EA\u5DF1\u70BA\u4EC0\u9EBC\u505A\u9019\u500B\u5224\u65B7\uFF0C\u4E5F\u9858\u610F\u5728\u770B\u932F\u7684\u6642\u5019\uFF0C\u628A\u554F\u984C\u627E\u51FA\u4F86\u3002" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsx3("h2", { children: "\u53D4\u600E\u9EBC\u62C6\u4E00\u5834\u7403\uFF1F" }),
            [
              ["\u7403\u968A\u7D50\u69CB", "\u6230\u7E3E\u8DDF\u6392\u540D\u5148\u653E\u4E00\u908A\u3002\u4E3B\u529B\u4E0D\u6253\uFF0C\u8AB0\u63A5\u624B\u7403\u6B0A\uFF1F\u66FF\u88DC\u8F2A\u63DB\u6490\u4E0D\u6490\u5F97\u4F4F\uFF1F\u518D\u770B\u9019\u5957\u9663\u5BB9\u7684\u653B\u9632\u6548\u7387\uFF0C\u78B0\u4E0A\u4ECA\u5929\u7684\u5C0D\u624B\uFF0C\u9084\u80FD\u4E0D\u80FD\u7167\u539F\u4F86\u7684\u7BC0\u594F\u6253\u3002"],
              ["\u521D\u76E4\u7814\u7A76", "\u53D4\u5148\u628A\u6642\u9593\u62C9\u56DE\u958B\u76E4\u90A3\u4E00\u523B\u3002\u7576\u6642\u5DF2\u7D93\u77E5\u9053\u54EA\u4E9B\u9663\u5BB9\u6D88\u606F\uFF1F\u7167\u5169\u968A\u7684\u689D\u4EF6\u548C\u5E02\u5834\u9810\u671F\uFF0C\u9019\u500B\u8B93\u5206\u600E\u9EBC\u89E3\u91CB\uFF1F"],
              ["\u76E4\u53E3\u8B8A\u5316", "\u628A\u4E0D\u540C\u6642\u9593\u7684\u8B93\u5206\u3001\u5927\u5C0F\u5206\u8DDF\u8CE0\u7387\u6392\u958B\uFF0C\u5C0D\u7167\u50B7\u5175\u6D88\u606F\u548C\u5148\u767C\u540D\u55AE\u516C\u5E03\u7684\u6642\u9593\u3002\u5149\u770B\u5347\u76E4\u3001\u964D\u76E4\uFF0C\u731C\u4E0D\u51FA\u838A\u5BB6\u600E\u9EBC\u60F3\u3002"],
              ["\u4EA4\u53C9\u9A57\u8B49", "\u628A\u653B\u9632\u6253\u6CD5\u3001\u6BD4\u8CFD\u6578\u64DA\u3001\u81E8\u5834\u6D88\u606F\u8DDF\u4E0D\u540C\u5E02\u5834\u7684\u5B9A\u50F9\u64FA\u5728\u4E00\u8D77\u3002\u54EA\u88E1\u5C0D\u5F97\u4E0A\uFF1F\u54EA\u88E1\u8AAA\u4E0D\u901A\uFF1F\u6709\u77DB\u76FE\uFF0C\u53D4\u5C31\u56DE\u982D\u67E5\u3002"],
              ["\u8CFD\u5F8C\u4FEE\u6B63", "\u7FFB\u56DE\u8CFD\u524D\u539F\u6587\uFF0C\u627E\u51FA\u6BD4\u8CFD\u5F9E\u54EA\u4E00\u523B\u958B\u59CB\u8DDF\u9810\u60F3\u4E0D\u540C\u3002\u7D50\u679C\u597D\u4E0D\u4EE3\u8868\u5206\u6790\u4E00\u5B9A\u6B63\u78BA\uFF1B\u7D50\u679C\u4E0D\u597D\uFF0C\u4E5F\u5FC5\u9808\u5206\u8FA8\u7A76\u7ADF\u662F\u54EA\u4E00\u500B\u5224\u65B7\u51FA\u4E86\u554F\u984C\u3002"]
            ].map(([title, body], i) => /* @__PURE__ */ jsxs3("details", { children: [
              /* @__PURE__ */ jsxs3("summary", { children: [
                /* @__PURE__ */ jsxs3("span", { "aria-hidden": "true", children: [
                  "0",
                  i + 1
                ] }),
                title
              ] }),
              /* @__PURE__ */ jsx3("p", { children: body })
            ] }, title))
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("section", { className: "club31", id: "community", "aria-labelledby": "club-title", children: [
          /* @__PURE__ */ jsxs3("h2", { id: "club-title", children: [
            "\u8A8D\u8B58\u6372\u6BDB\u53D4\u7684",
            /* @__PURE__ */ jsx3("span", { children: "\u6703\u54E1\u793E\u7FA4" })
          ] }),
          /* @__PURE__ */ jsx3("p", { children: "\u5982\u679C\u4F60\u559C\u6B61\u53D4\u770B\u7403\u3001\u770B\u76E4\u7684\u65B9\u5F0F\uFF0C\u60F3\u9032\u4E00\u6B65\u4E86\u89E3\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78\uFF0C\u6B61\u8FCE\u52A0 LINE \u8DDF\u53D4\u804A\u804A\u3002" }),
          /* @__PURE__ */ jsx3("ol", { children: [
            ["\u5B98\u7DB2\u516C\u958B\u5167\u5BB9", "\u7CBE\u9078\u8CFD\u4E8B\u5206\u6790\u3001\u9AD4\u80B2\u77E5\u8B58\u5C08\u6B04\u3001\u516C\u958B\u6230\u7E3E\u548C\u8CFD\u5F8C\u6DF1\u5EA6\u6AA2\u8A0E\uFF0C\u90FD\u80FD\u76F4\u63A5\u770B\u3002"],
            ["\u52A0\u5165\u6372\u6BDB\u53D4 LINE \u597D\u53CB", "\u554F\u53D4\u7FA4\u7D44\u600E\u9EBC\u904B\u4F5C\u3001\u5BE6\u969B\u5206\u4EAB\u54EA\u4E9B\u5167\u5BB9\uFF0C\u4EE5\u53CA\u81EA\u5DF1\u662F\u5426\u7B26\u5408\u5165\u7FA4\u8CC7\u683C\u3002"],
            ["\u6703\u54E1\u793E\u7FA4", "\u7B26\u5408\u8CC7\u683C\u4E26\u6B63\u5F0F\u5165\u7FA4\uFF0C\u624D\u80FD\u95B1\u8B80\u5B8C\u6574\u7FA4\u5167\u63A8\u85A6\u5167\u5BB9\uFF0C\u8DDF\u5927\u5BB6\u4E00\u8D77\u8A0E\u8AD6\u6BD4\u8CFD\u3002"]
          ].map(([title, body], i) => /* @__PURE__ */ jsxs3("li", { children: [
            /* @__PURE__ */ jsxs3("span", { children: [
              "0",
              i + 1
            ] }),
            /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsx3("h3", { children: title }),
              body
            ] })
          ] }, title)) }),
          /* @__PURE__ */ jsxs3("div", { className: "inviteRow", children: [
            /* @__PURE__ */ jsx3(Join, { slot: "home_community", children: "\u52A0\u53D4 LINE" }),
            /* @__PURE__ */ jsx3("small", { children: "\u7FA4\u7D44\u50C5\u958B\u653E\u7B26\u5408\u8CC7\u683C\u7684\u5E73\u53F0\u6295\u6CE8\u6703\u54E1\uFF0C\u52A0\u5165\u597D\u53CB\u4E0D\u4EE3\u8868\u53D6\u5F97\u5165\u7FA4\u8CC7\u683C\u3002" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Portrait() {
  return /* @__PURE__ */ jsx3("img", { className: "portrait42", src: "/avatar-192.webp?v=35490c11f19e", width: "76", height: "76", alt: "\u6372\u6BDB\u53D4\u672C\u4EBA", decoding: "async" });
}
function Join({ slot, children }) {
  return /* @__PURE__ */ jsx3("a", { className: "join31", style: slot === "home_latest" ? { display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 14px", minHeight: 48, fontSize: 16, fontWeight: 750, borderRadius: 5, background: "#06c755", color: "#041e12", textDecoration: "none", textAlign: "center", boxSizing: "border-box" } : void 0, "data-line-slot": slot, href: RECORD_LINE_URL, target: "_blank", rel: "noopener noreferrer", children });
}
function PregameHint() {
  return /* @__PURE__ */ jsxs3("div", { className: "hint71", children: [
    /* @__PURE__ */ jsx3("span", { children: "\u4F60\u4E0B\u6CE8\u90FD\u8F38\u5728\u54EA\uFF1F\u53D4\u628A\u8F38\u9322\u7684\u4EBA\u5206\u6210 5 \u7A2E\u3002" }),
    /* @__PURE__ */ jsx3("a", { href: "https://qmaoball.com/#test", children: "\u9EDE 3 \u984C\u6E2C\u4E00\u4E0B\uFF0C\u4E0D\u7528\u5148\u52A0\u597D\u53CB \u2192" })
  ] });
}
function VideoInvite({ format }) {
  let copy2 = videoInvites[format];
  return /* @__PURE__ */ jsxs3("aside", { className: "invite31 video58", "aria-labelledby": "invite58-title", children: [
    /* @__PURE__ */ jsx3("strong", { id: "invite58-title", children: copy2.title }),
    /* @__PURE__ */ jsx3("p", { children: copy2.description }),
    /* @__PURE__ */ jsx3("div", { className: "inviteRow", children: /* @__PURE__ */ jsx3(Join, { slot: "article_end", children: copy2.action }) })
  ] });
}
function ArticleInvite({ kind, pregame = !1 }) {
  if (pregame) return /* @__PURE__ */ jsxs3("aside", { className: "invite31 invitation51", children: [
    /* @__PURE__ */ jsxs3("div", { className: "author42", children: [
      /* @__PURE__ */ jsx3(Portrait, {}),
      /* @__PURE__ */ jsx3("span", { children: "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78" })
    ] }),
    /* @__PURE__ */ jsxs3("p", { children: [
      "\u770B\u7403\u3001\u770B\u76E4 25 \u5E74\uFF0C\u53D4\u5728\u610F\u7684\u4E0D\u53EA\u662F\u8AB0\u6703\u8D0F\uFF0C",
      /* @__PURE__ */ jsx3("br", {}),
      "\u800C\u662F\u5E02\u5834\u70BA\u4EC0\u9EBC\u6703\u958B\u51FA\u9019\u6A23\u7684\u76E4\u3002"
    ] }),
    /* @__PURE__ */ jsx3("p", { children: "\u60F3\u77E5\u9053\u53D4\u6700\u5F8C\u600E\u9EBC\u5224\u65B7\u9019\u5834\u6BD4\u8CFD\uFF1F" }),
    /* @__PURE__ */ jsx3("p", { children: "\u6B61\u8FCE\u52A0\u53D4\u7684 LINE\uFF0C\u6709\u7A7A\u4E00\u8D77\u804A\u804A\u7403\u3002" }),
    /* @__PURE__ */ jsx3("div", { className: "inviteRow", children: /* @__PURE__ */ jsx3(Join, { slot: "article_end", children: "\u52A0\u53D4 LINE\uFF5C\u67E5\u770B\u4ECA\u65E5\u516C\u63A8" }) })
  ] });
  let title = { review: "\u60F3\u804A\u804A\u9019\u5834\u7684\u8F49\u6298\uFF1F", game: "\u60F3\u77E5\u9053\u53D4\u600E\u9EBC\u505A\u8CFD\u524D\u5224\u65B7\uFF1F", knowledge: "\u60F3\u628A\u9019\u7BC7\u7684\u89C0\u5FF5\u7528\u5728\u4E0B\u4E00\u5834\u7403\uFF1F" }[kind];
  return /* @__PURE__ */ jsxs3("aside", { className: "invite31", children: [
    /* @__PURE__ */ jsxs3("div", { className: "author42", children: [
      /* @__PURE__ */ jsx3(Portrait, {}),
      /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("span", { children: "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78" }),
        /* @__PURE__ */ jsx3("strong", { children: title })
      ] })
    ] }),
    /* @__PURE__ */ jsx3("p", { children: kind === "game" ? "\u770B\u7403\u3001\u770B\u76E425\u5E74\uFF0C\u53D4\u4E0D\u53EA\u770B\u7403\u968A\u5F37\u5F31\uFF0C\u66F4\u91CD\u8996\u76E4\u53E3\u70BA\u4EC0\u9EBC\u9019\u6A23\u958B\u3002\u60F3\u770B\u4ECA\u5929\u7684\u516C\u63A8\u65B9\u5411\u8207\u8A73\u7D30\u5206\u6790\uFF0C\u6B61\u8FCE\u52A0\u53D4\u7684 LINE\u3002" : "\u54EA\u4E00\u6BB5\u8DDF\u4F60\u60F3\u7684\u4E0D\u4E00\u6A23\uFF1F\u52A0 LINE \u8DDF\u53D4\u8AAA\u8AAA\u3002\u60F3\u554F\u7FA4\u88E1\u9084\u5206\u4EAB\u4E9B\u4EC0\u9EBC\u3001\u600E\u9EBC\u52A0\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u554F\u53D4\u3002" }),
    /* @__PURE__ */ jsxs3("div", { className: "inviteRow", children: [
      /* @__PURE__ */ jsx3(Join, { slot: "article_end", children: "\u52A0\u53D4 LINE\uFF0C\u67E5\u770B\u4ECA\u65E5\u516C\u63A8" }),
      /* @__PURE__ */ jsx3("small", { children: "\u52A0\u597D\u53CB\u4E0D\u4EE3\u8868\u5165\u7FA4\u3002\u7FA4\u7D44\u50C5\u958B\u653E\u7B26\u5408\u8CC7\u683C\u7684\u5E73\u53F0\u6295\u6CE8\u6703\u54E1\u3002" })
    ] })
  ] });
}
var Match, Cards, Lead, Topics, StoryHeading, Timeline, Contact, Method, RecordFilters, RecordSource, homeTitle, homeDescription, homeQuestions, testLabel, videoInvites, init_Reader = __esm({
  "shared/Reader.tsx"() {
    "use strict";
    init_HomeQuiz();
    init_Knowledge();
    init_views();
    init_publicRecord();
    ({ Match, Cards, Lead, Topics, StoryHeading, Timeline, Contact, Method, RecordFilters, RecordSource } = views(React2.createElement));
    homeTitle = "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78\uFF5C\u8F38\u9322\u7684\u4EBA\u5C31 5 \u7A2E\uFF0C\u4F60\u662F\u54EA\u4E00\u7A2E\uFF1F", homeDescription = "\u53D4\u770B\u7403 25 \u5E74\uFF0C\u8F38\u9322\u7684\u4EBA\u5C31 5 \u7A2E\u3002\u4F60\u662F\u54EA\u4E00\u7A2E\uFF1F\u9EDE 3 \u984C\u5C31\u77E5\u9053\uFF0C\u4E0D\u7528\u767B\u5165\uFF0C\u4E0D\u7528\u5148\u52A0\u597D\u53CB\u3002", homeQuestions = [
      ["\u8981\u9322\u55CE\uFF1F", "\u4E0D\u7528\u3002\u6E2C\u9A57\u5728\u9019\u4E00\u9801\u5C31\u80FD\u505A\uFF0C\u52A0\u597D\u53CB\u4E5F\u514D\u8CBB\u3002"],
      ["\u6E2C\u5B8C\u5462\uFF1F", "\u52A0\u53D4 LINE\uFF0C\u50B3\u4F60\u90A3\u4E00\u578B\u7684\u540D\u5B57\uFF0C\u53D4\u56DE\u4F60\u5148\u6539\u54EA\u4E00\u4EF6\u4E8B\u3002\u4E4B\u5F8C\u4E0B\u6CE8\u524D\uFF0C\u628A\u4F60\u60F3\u4E0B\u7684\u90A3\u5F35\u50B3\u904E\u4F86\uFF0C\u53D4\u8DDF\u4F60\u8AAA\u5B83\u6700\u53EF\u80FD\u600E\u9EBC\u8F38\u3002\u6BCF\u4EBA\u6BCF\u9031 1 \u5F35\u3002"],
      ["\u53D4\u6703\u8DDF\u6211\u8AAA\u9019\u5F35\u6703\u4E0D\u6703\u904E\u55CE\uFF1F", "\u4E0D\u6703\uFF0C\u6C92\u6709\u4EBA\u77E5\u9053\u3002\u53D4\u53EA\u8AAA\u5B83\u6700\u53EF\u80FD\u600E\u9EBC\u8F38\u3002\u8DDF\u4E0D\u8DDF\u4F60\u6C7A\u5B9A\uFF0C\u600E\u9EBC\u770B\u6211\u8CA0\u8CAC\u3002"],
      ["\u4E00\u5B9A\u8981\u5165\u7FA4\u55CE\uFF1F", "\u4E0D\u7528\u3002\u6E2C\u9A57\u5728\u7DB2\u7AD9\u5C31\u80FD\u505A\uFF0C\u6BCF\u9031 1 \u5F35\u52A0\u597D\u53CB\u5C31\u6709\u3002\u7FA4\u7D44\u53E6\u5916\u6709\u8CC7\u683C\uFF0C\u4E0B\u9762\u7684\u6703\u54E1\u793E\u7FA4\u8AAA\u660E\u6709\u5BEB\u3002"]
    ], testLabel = "\u6E2C\u6211\u662F\u54EA\u4E00\u7A2E";
    videoInvites = {
      long: {
        title: "\u770B\u5B8C\u4E86\uFF0C\u60F3\u77E5\u9053\u53D4\u6700\u5F8C\u7AD9\u54EA\u908A\uFF1F",
        description: "\u53D4\u770B\u7403\u3001\u770B\u76E4 25 \u5E74\uFF0C\u65B9\u5411\u3001\u7406\u7531\u548C\u98A8\u96AA\u90FD\u6703\u4E00\u8D77\u770B\u3002\u60F3\u4E86\u89E3\u7FA4\u88E1\u600E\u9EBC\u5206\u4EAB\u3001\u600E\u9EBC\u52A0\u5165\uFF0C\u4F86\u627E\u53D4\u804A\u804A\u3002",
        action: "\u52A0\u53D4 LINE\uFF5C\u804A\u804A\u600E\u9EBC\u9032\u7FA4"
      },
      short: {
        title: "\u65B9\u5411\u4F60\u77E5\u9053\u4E86\uFF0C\u5E7E\u5206\u53D4\u624D\u8DDF\uFF1F",
        description: "\u5DEE 1 \u5206\uFF0C\u7D50\u679C\u5C31\u53EF\u80FD\u4E0D\u4E00\u6A23\u3002\u770B\u597D\u54EA\u968A\u4E4B\u5F8C\uFF0C\u51FA\u624B\u689D\u4EF6\u4E5F\u5F97\u770B\u6E05\u695A\u3002",
        action: "\u52A0\u53D4 LINE\uFF5C\u4E86\u89E3\u7FA4\u5167\u5206\u4EAB\u8207\u5165\u7FA4\u65B9\u5F0F"
      }
    };
  }
});

// shared/Figures20.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function Bars({ data: [title, labels, teams, note] }) {
  return /* @__PURE__ */ jsxs4("figure", { className: "box20", children: [
    /* @__PURE__ */ jsx4("figcaption", { children: title }),
    labels.map((label, i) => {
      let max = Math.max(Number.EPSILON, ...teams.map((t2) => Math.abs(t2[1][i])));
      return /* @__PURE__ */ jsxs4("div", { className: "metric20", children: [
        /* @__PURE__ */ jsx4("strong", { children: label }),
        teams.map(([team, values], j) => /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx4("span", { children: team }),
          /* @__PURE__ */ jsxs4("svg", { "aria-hidden": "true", viewBox: "0 0 100 6", preserveAspectRatio: "none", children: [
            /* @__PURE__ */ jsx4("rect", { width: "100", height: "6", fill: "#29394b" }),
            /* @__PURE__ */ jsx4("rect", { width: 100 * Math.abs(values[i]) / max, height: "6", fill: values[i] < 0 ? "#dc8d88" : j ? "#9cc1d8" : "#ff9754" })
          ] }),
          /* @__PURE__ */ jsx4("b", { children: values[i] })
        ] }, j))
      ] }, i);
    }),
    /* @__PURE__ */ jsx4("small", { children: note }),
    teams.some((t2) => t2[1].some((x) => x < 0)) && /* @__PURE__ */ jsx4("small", { children: "\u9577\u689D\u4EE3\u8868\u7D55\u5C0D\u503C\uFF0C\u6B63\u8CA0\u4EE5\u6578\u5B57\u70BA\u6E96\u3002" })
  ] });
}
function Graphic({ page: page3, body }) {
  let has = (url) => body.split(/\r?\n/).some((l) => l.trim() === url);
  if (has("https://www.nba.com/stats/help/glossary") && body.includes("Effective Field Goal Percentage")) return /* @__PURE__ */ jsxs4("figure", { className: "box20", children: [
    /* @__PURE__ */ jsx4("figcaption", { children: "\u6709\u6548\u547D\u4E2D\u7387\u600E\u9EBC\u7B97\uFF1F" }),
    /* @__PURE__ */ jsx4("strong", { children: "\uFF08\u9032\u7403\u6578 \uFF0B \u4E09\u5206\u9032\u7403\u6578 \xD7 0.5\uFF09\xF7 \u51FA\u624B\u6578" }),
    /* @__PURE__ */ jsx4("small", { children: "\u5148\u628A\u4E09\u5206\u7403\u591A\u5F97\u7684\u90A3\u4E00\u5206\u63DB\u7B97\u6210\u534A\u9846\u5169\u5206\u7403\uFF0C\u518D\u548C\u51FA\u624B\u6578\u76F8\u6BD4\u3002\u8CC7\u6599\u4F9D\u64DA\u70BA NBA \u6578\u64DA\u8FAD\u5178\u3002" })
  ] });
  if (has("https://www.mlb.com/glossary/standard-stats/inherited-runner") && body.includes("\u4E8C\u3001\u4E09\u58D8") && body.includes("\u4E00\u51FA\u5C40")) return /* @__PURE__ */ jsxs4("figure", { className: "box20 diamond20", children: [
    /* @__PURE__ */ jsx4("figcaption", { children: "\u63DB\u6295\u7576\u4E0B\uFF5C\u539F\u6587\u6559\u5B78\u60C5\u5883" }),
    /* @__PURE__ */ jsxs4("svg", { viewBox: "0 0 200 134", width: "200", role: "img", "aria-label": "\u4E8C\u58D8\u3001\u4E09\u58D8\u6709\u8DD1\u8005\uFF0C\u4E00\u58D8\u7A7A\u58D8", children: [
      /* @__PURE__ */ jsx4("path", { d: "M100 117 48 65 100 13 152 65Z", stroke: "#9db1bf", fill: "none", strokeWidth: "2" }),
      [[48, 65], [100, 13], [152, 65], [100, 117]].map(([x, y], i) => /* @__PURE__ */ jsx4("rect", { x: x - 7, y: y - 7, width: "14", height: "14", transform: "rotate(45 " + x + " " + y + ")", fill: i < 2 ? "#ff9754" : "#182435", stroke: "white" }, i))
    ] }),
    /* @__PURE__ */ jsx4("strong", { children: "\u4E00\u51FA\u5C40\uFF0C\u4E8C\u3001\u4E09\u58D8\u6709\u4EBA" }),
    /* @__PURE__ */ jsx4("small", { children: "\u6A58\u8272\u6A19\u51FA\u524D\u4EFB\u6295\u624B\u7559\u4E0B\u7684\u8DD1\u8005\u3002\u9019\u5C40\u7528\u4F86\u8AAA\u660E\u5931\u5206\u6B78\u5C6C\uFF0C\u6C92\u6709\u5BE6\u6230\u7528\u7403\u6578\u7D00\u9304\u3002" })
  ] });
  let key2 = Object.keys(boxes).find((k) => has("https://statsdmz.nba.com/pdfs/" + k.slice(0, 8) + "/" + k + ".pdf#page=1"));
  return !key2 || !has("https://statsdmz.nba.com/pdfs/" + key2.slice(0, 8) + "/" + key2 + ".pdf#page=1") ? null : key2 === "20261215_SASCLE" && body.includes("Plus-Minus") && body.includes("39") ? /* @__PURE__ */ jsxs4("figure", { className: "box20", children: [
    /* @__PURE__ */ jsx4("figcaption", { children: "Wembanyama\uFF5C\u99AC\u523A\u4F5C\u5BA2\u9A0E\u58EB" }),
    /* @__PURE__ */ jsx4("div", { className: "numbers20", children: ["39 \u5F97\u5206", "12 \u7C43\u677F", "\u22124 \u6B63\u8CA0\u503C"].map((x) => /* @__PURE__ */ jsx4("strong", { children: x }, x)) }),
    /* @__PURE__ */ jsx4("small", { children: "\u99AC\u523A\u4EE5 117 \u6BD4 113 \u8D0F\u7403\u3002\u4ED6\u5728\u5834\u7684\u6642\u9593\u88E1\uFF0C\u7403\u968A\u7E3D\u5171\u5C11\u5F97 4 \u5206\u3002\u6578\u64DA\u898B\u4E0B\u65B9\u5B98\u65B9\u8A08\u5206\u8868\u3002" })
  ] }) : /* @__PURE__ */ jsx4(Bars, { data: boxes[key2] });
}
var boxes, init_Figures20 = __esm({
  "shared/Figures20.tsx"() {
    "use strict";
    boxes = {
      "20261216_MIAMEM": ["\u71B1\u706B\u4F5C\u5BA2\u7070\u718A\uFF5C\u9010\u7BC0\u5F97\u5206", ["\u7B2C\u4E00\u7BC0", "\u7B2C\u4E8C\u7BC0", "\u7B2C\u4E09\u7BC0", "\u7B2C\u56DB\u7BC0", "\u7D42\u5834"], [["\u71B1\u706B", [36, 23, 16, 31, 106]], ["\u7070\u718A", [29, 28, 23, 33, 113]]], "\u7B2C\u4E09\u7BC0\u7070\u718A\u6DE8\u52DD 7 \u5206\uFF0C\u5F9E\u534A\u5834\u843D\u5F8C 2 \u5206\u8F49\u70BA\u9818\u5148 5 \u5206\u3002"],
      "20261212_ORLPHI_book": ["\u9B54\u8853\u4F5C\u5BA2\u8CBB\u57CE\uFF5C\u9010\u7BC0\u5F97\u5206", ["\u7B2C\u4E00\u7BC0", "\u7B2C\u4E8C\u7BC0", "\u7B2C\u4E09\u7BC0", "\u7B2C\u56DB\u7BC0", "\u7D42\u5834"], [["\u9B54\u8853", [37, 31, 30, 20, 118]], ["76 \u4EBA", [25, 27, 30, 18, 100]]], "\u9B54\u8853\u534A\u5834\u9818\u5148 16 \u5206\uFF0C\u7B2C\u4E09\u7BC0\u5169\u968A\u5404\u5F97 30 \u5206\u3002"],
      "20261215_SASCLE": ["\u99AC\u523A\u4F5C\u5BA2\u9A0E\u58EB\uFF5C\u4E8C\u6B21\u9032\u653B", ["\u4E8C\u6B21\u9032\u653B\u5F97\u5206", "\u5FEB\u653B\u5F97\u5206"], [["\u99AC\u523A", [18, 13]], ["\u9A0E\u58EB", [5, 7]]], "\u5169\u968A\u4E8C\u6B21\u9032\u653B\u5F97\u5206\u76F8\u5DEE 13 \u5206\u3002"],
      "20261211_SASBOS_book": ["\u99AC\u523A\u8207\u585E\u723E\u63D0\u514B\uFF5C\u7403\u6B0A\u6BD4\u8F03", ["\u9032\u653B\u7C43\u677F", "\u51FA\u624B\u6B21\u6578", "\u4E8C\u6B21\u9032\u653B\u5F97\u5206"], [["\u99AC\u523A", [5, 79, 9]], ["\u585E\u723E\u63D0\u514B", [17, 98, 11]]], "\u7DA0\u8ECD\u591A\u6436 12 \u500B\u9032\u653B\u7C43\u677F\uFF0C\u591A\u4E86 19 \u6B21\u6295\u7C43\u51FA\u624B\u3002"],
      "20261214_GSWMEM_book": ["\u52C7\u58EB\u4F5C\u5BA2\u7070\u718A\uFF5C\u653B\u9632\u5F97\u5206", ["\u7981\u5340\u5F97\u5206", "\u4E8C\u6B21\u9032\u653B\u5F97\u5206", "\u5FEB\u653B\u5F97\u5206"], [["\u52C7\u58EB", [40, 23, 10]], ["\u7070\u718A", [48, 25, 11]]], "\u7981\u5340\u5F97\u5206\u5DEE 8 \u5206\uFF0C\u5FEB\u653B\u5F97\u5206\u5DEE 3 \u5206\u3002"]
    };
  }
});

// shared/Visual20.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function Chart({ v }) {
  let { k, title, note, source: source2, rows } = v;
  return /* @__PURE__ */ jsxs5("div", { className: "qm-sources", children: [
    k === 0 || k === 5 ? /* @__PURE__ */ jsxs5("figure", { className: "qs-timeline", children: [
      /* @__PURE__ */ jsx5("figcaption", { children: /* @__PURE__ */ jsx5("strong", { children: title }) }),
      /* @__PURE__ */ jsx5("ol", { children: rows.map(([t2, label, url], i) => /* @__PURE__ */ jsx5("li", { children: url ? /* @__PURE__ */ jsxs5("a", { href: url, target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ jsx5("time", { children: t2 }),
        /* @__PURE__ */ jsx5("span", { className: "qs-status", children: label }),
        /* @__PURE__ */ jsxs5("span", { className: "qs-jump", children: [
          url.match(/#page=(\d+)$/)?.[1] ? "\u7B2C " + url.split("#page=")[1] + " \u9801" : "\u67E5\u770B",
          " \u2197"
        ] })
      ] }) : /* @__PURE__ */ jsxs5("div", { className: "step20", children: [
        /* @__PURE__ */ jsx5("strong", { children: t2 }),
        " ",
        label
      ] }) }, i)) }),
      note && /* @__PURE__ */ jsx5("div", { className: "qs-foot", children: note })
    ] }) : /* @__PURE__ */ jsx5(Bars, { data: [title, rows[0].slice(1), rows.slice(1).map((r) => [r[0], r.slice(1).map(Number)]), note] }),
    source2 !== "-" && /* @__PURE__ */ jsx5(Source, { label: "\u67E5\u770B\u5716\u5361\u8CC7\u6599\u4F86\u6E90", url: source2 })
  ] });
}
function Source({ label, url }) {
  if (!https(url)) return /* @__PURE__ */ jsx5("p", { children: label });
  let host = new URL(url).hostname.replace(/^www\./, ""), pg = url.match(/#page=(\d+)$/)?.[1];
  return /* @__PURE__ */ jsx5("ul", { className: "qs-links", children: /* @__PURE__ */ jsx5("li", { children: /* @__PURE__ */ jsxs5("a", { href: url, target: "_blank", rel: "noopener noreferrer", children: [
    /* @__PURE__ */ jsxs5("span", { children: [
      /* @__PURE__ */ jsx5("svg", { width: "19", height: "19", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", "aria-hidden": "true", children: /* @__PURE__ */ jsx5("path", { d: "M5 3H15L20 8V21H5Z M14 3V9H20 M8 13H17 M8 17H15" }) }),
      label || "\u53C3\u8003\u8CC7\u6599 \xB7 " + host
    ] }),
    /* @__PURE__ */ jsxs5("span", { className: "qs-type", children: [
      pg ? "PDF \xB7 \u7B2C " + pg + " \u9801" : /\.pdf\b/i.test(url) ? "PDF" : "\u7DB2\u9801\u8CC7\u6599",
      " \u2197"
    ] })
  ] }) }) });
}
var init_Visual20 = __esm({
  "shared/Visual20.tsx"() {
    "use strict";
    init_media20();
    init_Figures20();
  }
});

// shared/chart20.ts
function parseChart(s) {
  try {
    let [kind, title, source2, note, ...data] = s.trim().split(/\r?\n/), k = types.indexOf(kind.slice(4)), rows = data.map((l) => l.split(/[|｜\t]/).map((x) => x.trim()));
    if (!kind.startsWith("::: ") || k < 0 || !title?.trim() || !note || title.length > 120 || note.length > 500 || !rows.length || rows.length > 25 || (k === 0 ? source2 !== "-" : !https(source2)) || rows.some((r) => r.some((x) => !x || x.length > 1e3) || r.length !== rows[0].length)) return;
    if (k === 0 || k === 5) {
      if (rows.some((r) => r.length !== (k === 0 ? 3 : 2) || !r[0] || k === 0 && !https(r[2]))) return;
    } else if (rows.length < 2 || rows[0].length < 2 || rows[0].length > 14 || rows.slice(1).some((r) => r.slice(1).some((x) => !/^-?\d{1,8}(\.\d{1,5})?$/.test(x) || [3, 4].includes(k) && !/^\d+$/.test(x)))) return;
    return { k, title, source: source2, note: note === "-" ? "" : note, rows };
  } catch {
    return;
  }
}
function chartsOK(text2) {
  return text2.split(/^::: /m).slice(1).every((b) => {
    let i = b.search(/^:::\s*$/m);
    return i >= 0 && !!parseChart("::: " + b.slice(0, i));
  });
}
var types, init_chart20 = __esm({
  "shared/chart20.ts"() {
    "use strict";
    init_media20();
    types = ["\u50B7\u5175\u6642\u9593\u8EF8", "\u7403\u968A\u653B\u9632", "\u9032\u968E\u6578\u64DA", "\u9010\u7BC0\u6BD4\u5206", "\u6295\u624B\u8207\u725B\u68DA", "\u6559\u5B78\u6B65\u9A5F"];
  }
});

// shared/sources/captions.mjs
var captions, postReports, init_captions = __esm({
  "shared/sources/captions.mjs"() {
    "use strict";
    captions = [
      ["https://qmaoball.com/articles/g-2", "\u540C\u5834\u539F\u6587\uFF5C12 \u6708 17 \u65E5\u71B1\u706B\u4F5C\u5BA2\u7070\u718A", "https://qmaoball.com/articles/p-8880002", "\u71B1\u706B\u4F5C\u5BA2\u7070\u718A\u30FB\u8CFD\u524D\u539F\u6587"],
      ["https://qmaoball.com/articles/g-2", "NBA \u7D42\u5834\u8A08\u5206\u8868\uFF5C\u9010\u7BC0\u3001\u6295\u7C43\u3001\u72AF\u898F\u3001\u51FA\u8CFD", "https://statsdmz.nba.com/pdfs/20261216/20261216_MIAMEM.pdf#page=1", "NBA \u7D42\u5834\u8A08\u5206\u8868"],
      ["https://qmaoball.com/articles/g-2", "NBA \u5B98\u7DB2\u8CFD\u5F8C\u6230\u5831\uFF5C\u672B\u7BC0 3:52 \u8207 3:43", "https://www.nba.com/game/0022600376", "NBA \u672B\u7BC0\u6230\u5831"],
      ["https://qmaoball.com/articles/g-2", "\u71B1\u706B\u5B98\u65B9\u8CFD\u5F8C\u5206\u6790\uFF5C\u5340\u57DF\u9632\u5B88\u8207\u4E2D\u9593\u7A7A\u6A94", "https://www.nba.com/heat/news/coups-takeaways-paint-shutdown-memphis-coward-adebayo-edey", "\u71B1\u706B\u6230\u5831\u30FB\u5340\u57DF\u9632\u5B88"],
      ["https://qmaoball.com/articles/g-2", "\u71B1\u706B\u5B98\u65B9\u7D42\u5834\u9801", "https://www.nba.com/heat/game/0022600376-heat-vs-grizzlies-memphis-tn-12-16-2026", "\u71B1\u706B\u5B98\u65B9\u7D42\u5834\u9801"],
      ["https://qmaoball.com/articles/g-3", "\u56DE\u770B 12 \u6708 15 \u65E5\u8CBB\u57CE\u4F5C\u5BA2\u9B54\u8853\u7684\u516C\u958B\u8CFD\u524D\u539F\u6587", "https://qmaoball.com/articles/p-8820003", "\u8CBB\u57CE\u4F5C\u5BA2\u9B54\u8853\u30FB\u8CFD\u524D\u539F\u6587"],
      ["https://qmaoball.com/articles/g-3", "NBA \u5B98\u65B9\u8A08\u5206\u8868\uFF5C\u9B54\u8853\u4F5C\u5BA2\u8CBB\u57CE\uFF0C\u9010\u7BC0\u5F97\u5206", "https://statsdmz.nba.com/pdfs/20261212/20261212_ORLPHI_book.pdf#page=1", "\u8CBB\u57CE\u5834\u30FBNBA \u9010\u7BC0\u5F97\u5206"],
      ["https://qmaoball.com/articles/g-3", "76 \u4EBA\u5B98\u65B9\u6230\u5831\uFF5C\u8CBB\u57CE\u5834\u7D42\u5834", "https://www.nba.com/sixers/news/sixers-lose-to-magic-118-100", "\u8CBB\u57CE\u5834\u30FB76 \u4EBA\u6230\u5831"],
      ["https://qmaoball.com/articles/g-3", "76 \u4EBA\u5B98\u65B9\u6230\u5831\uFF5C\u5967\u862D\u591A\u5834\u534A\u5834\u3001\u7B2C\u4E09\u7BC0\u8207\u7D42\u5834", "https://www.nba.com/sixers/news/sixers-fall-to-magic-drop-season-series-in-orlando", "\u5967\u862D\u591A\u5834\u30FB76 \u4EBA\u6230\u5831"],
      ["https://qmaoball.com/articles/g-4", "12 \u6708 16 \u65E5\u99AC\u523A\u5C0D\u9A0E\u58EB\u8CFD\u524D\u539F\u6587", "https://qmaoball.com/articles/p-8850002", "\u99AC\u523A\u5C0D\u9A0E\u58EB\u30FB\u8CFD\u524D\u539F\u6587"],
      ["https://qmaoball.com/articles/g-4", "12 \u6708 12 \u65E5 NBA \u76C3\u6C7A\u8CFD\u8CFD\u524D\u539F\u6587", "https://qmaoball.com/articles/p-8730002", "NBA \u76C3\u6C7A\u8CFD\u30FB\u8CFD\u524D\u539F\u6587"],
      ["https://qmaoball.com/articles/g-4", "NBA \u5B98\u65B9\u8A08\u5206\u8868\uFF5C\u99AC\u523A\u4F5C\u5BA2\u9A0E\u58EB", "https://statsdmz.nba.com/pdfs/20261215/20261215_SASCLE.pdf#page=1", "\u99AC\u523A\u5C0D\u9A0E\u58EB\u30FB\u5B98\u65B9\u8A08\u5206\u8868"],
      ["https://qmaoball.com/articles/g-4", "NBA \u76C3\u6C7A\u8CFD\uFF5C\u5168\u5834\u6578\u64DA", "https://statsdmz.nba.com/pdfs/20261211/20261211_SASBOS_book.pdf#page=1", "NBA \u76C3\u6C7A\u8CFD\u30FB\u5168\u5834\u6578\u64DA"],
      ["https://qmaoball.com/articles/g-4", "NBA \u76C3\u6C7A\u8CFD\uFF5C\u7B2C\u4E09\u7BC0\u9010\u7403", "https://statsdmz.nba.com/pdfs/20261211/20261211_SASBOS_book.pdf#page=15", "NBA \u76C3\u6C7A\u8CFD\u30FB\u7B2C\u4E09\u7BC0\u9010\u7403"],
      ["https://qmaoball.com/articles/g-4", "NBA \u6578\u64DA\u8FAD\u5178\uFF5CPlus-Minus", "https://www.nba.com/stats/help/glossary", "NBA \u6578\u64DA\u8FAD\u5178\u30FB\u6B63\u8CA0\u503C"],
      ["https://qmaoball.com/articles/g-5", "\u56DE\u770B\u99AC\u523A\u5C0D\u585E\u723E\u63D0\u514B\u7684\u8CFD\u524D\u539F\u6587", "https://qmaoball.com/articles/p-8730002", "\u99AC\u523A\u5C0D\u585E\u723E\u63D0\u514B\u30FB\u8CFD\u524D\u539F\u6587"],
      ["https://qmaoball.com/articles/g-5", "NBA \u5B98\u65B9\u8A08\u5206\u8868\uFF5C\u5168\u5834\u51FA\u624B\u3001\u7C43\u677F\u8207\u5718\u968A\u5931\u8AA4", "https://statsdmz.nba.com/pdfs/20261211/20261211_SASBOS_book.pdf#page=1", "NBA \u76C3\u6C7A\u8CFD\u30FB\u5B98\u65B9\u8A08\u5206\u8868"],
      ["https://qmaoball.com/articles/g-5", "\u7B2C\u4E8C\u7BC0\u9010\u7403\uFF5CTatum \u7684\u5169\u6B21\u51FA\u624B", "https://statsdmz.nba.com/pdfs/20261211/20261211_SASBOS_book.pdf#page=11", "\u7B2C\u4E8C\u7BC0\u9010\u7403\u30FBTatum \u5169\u6B21\u51FA\u624B"],
      ["https://qmaoball.com/articles/g-5", "\u7B2C\u56DB\u7BC0\u9010\u7403\uFF5C\u7D42\u5834\u524D 56.4 \u79D2", "https://statsdmz.nba.com/pdfs/20261211/20261211_SASBOS_book.pdf#page=18", "\u7B2C\u56DB\u7BC0\u9010\u7403\u30FB\u6700\u5F8C 56.4 \u79D2"],
      ["https://qmaoball.com/articles/g-5", "\u585E\u723E\u63D0\u514B\u5B98\u65B9\u6C7A\u8CFD\u6230\u5831", "https://www.nba.com/celtics/news/game-recap-keys-20261211-sasbos", "\u585E\u723E\u63D0\u514B\u6C7A\u8CFD\u6230\u5831"],
      ["https://qmaoball.com/articles/g-5", "NBA \u6578\u64DA\u8FAD\u5178\uFF5CPoss", "https://www.nba.com/stats/help/glossary", "NBA \u6578\u64DA\u8FAD\u5178\u30FB\u56DE\u5408\u6578"],
      ["https://qmaoball.com/articles/g-6", "\u5EF6\u4F38\u95B1\u8B80\uFF5C\u4E0B\u4E00\u5834\u71B1\u706B\u5C0D\u7070\u718A\u7684\u539F\u6587\u4E5F\u8AC7\u5230 Jerome \u7F3A\u9663", "https://qmaoball.com/articles/p-8880002", "\u5EF6\u4F38\u95B1\u8B80\u30FB\u71B1\u706B\u5C0D\u7070\u718A"],
      ["https://qmaoball.com/articles/g-6", "NBA \u5B98\u65B9\u8A08\u5206\u8868\uFF5C\u52C7\u58EB\u4F5C\u5BA2\u7070\u718A", "https://statsdmz.nba.com/pdfs/20261214/20261214_GSWMEM_book.pdf#page=1", "\u52C7\u58EB\u5C0D\u7070\u718A\u30FB\u5B98\u65B9\u8A08\u5206\u8868"],
      ["https://qmaoball.com/articles/g-6", "NBA \u7B2C\u56DB\u7BC0\u9010\u7403\uFF5C\u66AB\u505C\u3001\u63DB\u4EBA\u8207\u6700\u5F8C 12.5 \u79D2", "https://statsdmz.nba.com/pdfs/20261214/20261214_GSWMEM_book.pdf#page=18", "\u7B2C\u56DB\u7BC0\u9010\u7403\u30FB\u6700\u5F8C 12.5 \u79D2"],
      ["https://qmaoball.com/articles/g-6", "\u7070\u718A\u5B98\u65B9\u8CFD\u5F8C\u5831\u5C0E\uFF5CCoward \u7684\u51FA\u624B\u8207\u5F97\u5206", "https://www.nba.com/grizzlies/news/grizzlies-defeat-warriors-behind-cedric-cowards-career-high-44-points", "\u7070\u718A\u6230\u5831\u30FBCoward \u7684\u51FA\u624B"],
      ["https://qmaoball.com/articles/g-6", "NBA \u7576\u65E5\u50B7\u5175\u5831\u544A\uFF5C\u7B2C 3 \u9801\uFF0CJerome \u5217 Out", "https://ak-static.cms.nba.com/referee/injury/Injury-Report_2026-12-14_12_45PM.pdf#page=3", "NBA \u50B7\u5175\u5831\u544A\u30FBJerome \u7F3A\u9663"],
      ["https://qmaoball.com/articles/g-7", "\u5EF6\u4F38\u95B1\u8B80\uFF5C\u91C0\u9152\u4EBA\u5C0D\u5149\u8292\uFF0C\u5148\u767C\u8207\u725B\u68DA\u89D2\u8272\u7684\u5207\u63DB", "https://qmaoball.com/articles/p-7560001", "\u5EF6\u4F38\u95B1\u8B80\u30FB\u91C0\u9152\u4EBA\u5C0D\u5149\u8292"],
      ["https://qmaoball.com/articles/g-7", "MLB \u540D\u8A5E\u8868\uFF5C\u63A5\u624B\u8DD1\u8005 IR", "https://www.mlb.com/glossary/standard-stats/inherited-runner", "MLB \u63A5\u624B\u8DD1\u8005\uFF08IR\uFF09"],
      ["https://qmaoball.com/articles/g-7", "MLB \u540D\u8A5E\u8868\uFF5C\u81EA\u8CAC\u5206 ER", "https://www.mlb.com/glossary/standard-stats/earned-run", "MLB \u81EA\u8CAC\u5206\uFF08ER\uFF09"],
      ["https://qmaoball.com/articles/g-7", "MLB \u540D\u8A5E\u8868\uFF5C\u6295\u7403\u5C40\u6578 IP", "https://www.mlb.com/glossary/standard-stats/innings-pitched", "MLB \u6295\u7403\u5C40\u6578\uFF08IP\uFF09"],
      ["https://qmaoball.com/articles/g-1", "\u5EF6\u4F38\u95B1\u8B80\uFF5C\u99AC\u523A\u5C0D\u585E\u723E\u63D0\u514B\u7684\u516C\u958B\u8CFD\u524D\u539F\u6587", "https://qmaoball.com/articles/p-8730002", "\u5EF6\u4F38\u95B1\u8B80\u30FB\u99AC\u523A\u5C0D\u585E\u723E\u63D0\u514B"],
      ["https://qmaoball.com/articles/g-1", "NBA \u6578\u64DA\u8FAD\u5178\uFF5CEffective Field Goal Percentage \u7684\u5B9A\u7FA9\u53CA\u516C\u5F0F", "https://www.nba.com/stats/help/glossary", "NBA \u6709\u6548\u547D\u4E2D\u7387\uFF08eFG%\uFF09"],
      ["https://qmaoball.com/articles/g-8", "\u540C\u5834\u539F\u6587\uFF5C12 \u6708 16 \u65E5\u99AC\u523A\u4F5C\u5BA2\u9A0E\u58EB", "https://qmaoball.com/articles/p-8850002", "\u99AC\u523A\u5C0D\u9A0E\u58EB\u30FB\u8CFD\u524D\u539F\u6587"],
      ["https://qmaoball.com/articles/g-8", "NBA \u898F\u5247\u7B2C 7 \u689D II\u3001IV \u7BC0", "https://official.nba.com/rule-no-7-24-second-clock/", "NBA \u898F\u5247\u7B2C 7 \u689D\u30FB\u7B2C II\u3001IV \u7BC0"],
      ["https://qmaoball.com/articles/g-8", "NBA \u806F\u76DF\u898F\u5247\u8B8A\u66F4\u516C\u544A", "https://www.nba.com/news/nba-board-governors-approves-rule-changes", "NBA \u898F\u5247\u8B8A\u66F4\u516C\u544A"],
      ["https://qmaoball.com/articles/g-8", "NBA \u6578\u64DA\u8FAD\u5178\uFF5CPoss", "https://www.nba.com/stats/help/glossary", "NBA \u6578\u64DA\u8FAD\u5178\u30FB\u56DE\u5408\u6578"],
      ["https://qmaoball.com/articles/g-8", "\u99AC\u523A\u5C0D\u9A0E\u58EB\u5B98\u65B9\u8A08\u5206\u8868", "https://statsdmz.nba.com/pdfs/20261215/20261215_SASCLE.pdf#page=1", "\u99AC\u523A\u5C0D\u9A0E\u58EB\u30FB\u5B98\u65B9\u8A08\u5206\u8868"]
    ], postReports = [
      ["NBA \u50B7\u5175\u5831\u544A\uFF5C\u53F0\u7063 07:45 \u7B2C 6 \u9801", "https://ak-static.cms.nba.com/referee/injury/Injury-Report_2026-12-16_06_45PM.pdf#page=6", "07:45", "\u51FA\u8CFD\u6210\u7591", "Questionable"],
      ["NBA \u50B7\u5175\u5831\u544A\uFF5C\u53F0\u7063 08:00 \u7B2C 6 \u9801", "https://ak-static.cms.nba.com/referee/injury/Injury-Report_2026-12-16_07_00PM.pdf#page=6", "08:00", "\u6539\u5217\u7F3A\u9663", "Out"],
      ["NBA \u50B7\u5175\u5831\u544A\uFF5C\u53F0\u7063 08:15 \u7B2C 6 \u9801", "https://ak-static.cms.nba.com/referee/injury/Injury-Report_2026-12-16_07_15PM.pdf#page=6", "08:15", "\u4ECD\u5217\u7F3A\u9663", "Out"],
      ["NBA \u50B7\u5175\u5831\u544A\uFF5C\u53F0\u7063 08:45 \u7B2C 6 \u9801", "https://ak-static.cms.nba.com/referee/injury/Injury-Report_2026-12-16_07_45PM.pdf#page=6", "08:45", "\u4ECD\u5217\u7F3A\u9663", "Out"]
    ];
  }
});

// shared/sources/sources.mjs
function normalize(input) {
  if (!input || typeof input.publicPage != "string" || !articleURL.test(input.publicPage) || !safeText(input.checked) || !stamp.test(input.checked) || !Array.isArray(input.source) || !input.source.length || input.source.length > 64) return null;
  let rows = [];
  for (let row2 of input.source) {
    if (!row2 || !safeText(row2.label) || !isSupported(row2.url)) return null;
    rows.push({ label: row2.label, url: row2.url });
  }
  return { publicPage: input.publicPage, checked: input.checked, source: rows };
}
function parseSourceLines(publicPage, heading, lines) {
  if (typeof heading != "string" || !["\u539F\u6587\u8207\u8CC7\u6599\u4F86\u6E90", "\u8CC7\u6599\u4F86\u6E90", "\u539F\u6587\u8207\u4F86\u6E90"].includes(heading.trim()) || !Array.isArray(lines) || lines.some((line) => typeof line != "string")) return null;
  let text2 = lines.map((s) => s.trim()).filter(Boolean), checked = text2.pop();
  if (!text2.length || text2.length % 2) return null;
  let source2 = [];
  for (let i = 0; i < text2.length; i += 2) source2.push({ label: text2[i], url: text2[i + 1] });
  return normalize({ publicPage, checked, source: source2 });
}
function postTimeline() {
  return '<figure class="qs-timeline"><figcaption><svg class="qs-ball" aria-hidden="true" focusable="false" viewBox="-100 -100 200 200"><g fill="none" stroke="currentColor" stroke-width="2" transform="rotate(21)"><circle r="95" stroke-width="1"/><circle r="86"/><path d="M-86 0H86M0 -86V86M-73 -46C-23 -54 -23 54 -73 46M73 -46C23 -54 23 54 73 46"/></g></svg><span class="qs-brand">QMAOBALL\u3000<span>\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78</span></span><strong>Post \u4F55\u6642\u6539\u5217\u7F3A\u9663\uFF1F</strong><span class="qs-player">Quinten Post\u3000<span>\u5DE6\u8173\u8E1D\u626D\u50B7</span></span></figcaption><div class="qs-context"><span>2026.12.17\u3000\u71B1\u706B\u4F5C\u5BA2\u7070\u718A</span><span>\u53F0\u7063\u6642\u9593</span></div><ol>' + postReports.map(([, url, time, zh, en], i) => "<li" + (i === 1 ? ' class="qs-change"' : "") + '><a href="' + escape(url) + '" ' + linkAttrs + ' aria-label="\u53F0\u7063\u6642\u9593 ' + time + "\uFF0C" + zh + " " + en + '\uFF0CNBA \u5B98\u65B9\u50B7\u5175\u5831\u544A\u7B2C 6 \u9801\uFF0C\u65B0\u5206\u9801\u958B\u555F PDF"><time datetime="2026-12-17T' + time + ':00+08:00">' + time + '</time><span class="qs-status"><strong>' + zh + '</strong><span lang="en">' + en + '</span></span><span class="qs-jump">PDF <span aria-hidden="true">\u2197</span></span></a></li>').join("") + '</ol><div class="qs-foot">\u9EDE\u6642\u9593\u67E5\u770B NBA \u5B98\u65B9\u50B7\u5175\u5831\u544A\u3002\u56DB\u4EFD\u90FD\u770B\u7B2C 6 \u9801\u3002</div></figure>';
}
function sourceButton(page3, row2) {
  let { label, url } = row2, short = titles.get(id(page3, label, url)) || label, pageNo = url.match(/#page=([1-9][0-9]*)$/)?.[1], local = url.startsWith("https://qmaoball.com/articles/"), kind = pageNo ? "PDF \xB7 \u7B2C " + pageNo + " \u9801" : local ? "\u7AD9\u5167\u539F\u6587" : url.endsWith(".pdf") ? "PDF" : url.includes("/glossary") ? "\u6578\u64DA\u8FAD\u5178" : url.includes("/game/") ? "\u6BD4\u8CFD\u7D00\u9304" : url.includes("/news/") ? "\u7403\u968A\u5831\u5C0E" : "\u5B98\u65B9\u8CC7\u6599";
  return '<li><a href="' + escape(url) + '" ' + linkAttrs + ' title="' + escape(label) + '"><span>' + '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 3H15L20 8V21H5Z M14 3V9H20 M8 13H17 M8 17H15"/></svg>' + escape(short) + '</span><span class="qs-type">' + kind + ' <span aria-hidden="true">\u2197</span></span></a></li>';
}
function renderSources(input) {
  let safe = normalize(input);
  if (!safe) return null;
  let { publicPage, checked, source: source2 } = safe, reports2 = source2.filter((v) => v.url.startsWith("https://ak-static.cms.nba.com/")), hasFullSeries = reports2.length === 4 && postReports.every(([label, url]) => reports2.filter((row2) => row2.url === url && row2.label === label).length === 1), rest = hasFullSeries ? source2.filter((v) => !reports2.includes(v)) : source2, buttons = rest.length ? '<ul class="qs-links">' + rest.map((row2) => sourceButton(publicPage, row2)).join("") + "</ul>" : "";
  return '<section class="qm-sources" aria-label="\u539F\u6587\u8207\u8CC7\u6599\u4F86\u6E90">' + (hasFullSeries ? postTimeline() : "") + buttons + '<small class="qs-stamp">' + escape(checked) + "</small></section>";
}
var articleURL, stamp, safeText, escape, id, titles, linkAttrs, isSupported, init_sources = __esm({
  "shared/sources/sources.mjs"() {
    "use strict";
    init_captions();
    articleURL = /^https:\/\/qmaoball\.com\/articles\/g-(?:new|[1-9][0-9]*)$/, stamp = /^資料查核時間｜[^<>\r\n]{1,100}$/u, safeText = (s) => typeof s == "string" && s.trim() === s && s.length > 0 && s.length <= 180 && !/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069<>]/u.test(s) && !/https?:|www\./i.test(s), escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"), id = (page3, label, url) => JSON.stringify([label, url]), titles = new Map(captions.map(([page3, label, url, short]) => [id(page3, label, url), short])), linkAttrs = 'target="_blank" rel="noopener noreferrer"', isSupported = (value) => {
      if (typeof value != "string" || value.length > 800 || !/^https:\/\/[a-z0-9.-]+\/[a-zA-Z0-9_./-]+(?:#page=[1-9][0-9]{0,2})?$/.test(value)) return !1;
      let target;
      try {
        target = new URL(value);
      } catch {
        return !1;
      }
      if (target.href !== value || target.pathname.includes("//")) return !1;
      let { hostname, pathname: p, hash } = target;
      switch (hostname) {
        case "qmaoball.com":
          return !hash && /^\/articles\/[pg]-[1-9][0-9]*$/.test(p);
        case "www.nba.com":
          return !hash && /^\/(?:game|news|stats\/help|[a-z]+\/(?:game|news))\//.test(p);
        case "official.nba.com":
          return !hash && /^\/rule-no-[0-9]+-[a-z0-9-]+\/?$/.test(p);
        case "www.mlb.com":
          return !hash && p.startsWith("/glossary/");
        case "ak-static.cms.nba.com":
          return /^\/referee\/injury\/Injury-Report_\d{4}-\d{2}-\d{2}_\d{2}_\d{2}[AP]M\.pdf$/.test(p);
        case "statsdmz.nba.com":
          return /^\/pdfs\/\d{8}\/\d{8}_[A-Z]{4,8}(?:_book)?\.pdf$/.test(p);
        default:
          return !1;
      }
    };
  }
});

// shared/sources/section.mjs
function renderPublicSourceBody({ publicPage, heading, paragraphs } = {}) {
  if (!Array.isArray(paragraphs)) return null;
  let lines = [];
  for (let text2 of paragraphs) {
    if (typeof text2 != "string") return null;
    lines.push(...text2.split(/\r\n?|\n/u));
  }
  return renderSources(parseSourceLines(publicPage, heading, lines));
}
var init_section = __esm({
  "shared/sources/section.mjs"() {
    "use strict";
    init_sources();
  }
});

// server/ReadingBody.tsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function cells(line) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((v) => v.trim());
}
function ReadingBody({ body, page: page3, images = [] }) {
  let lines = body.trim().split(/\r?\n/), out = [], heading = "", meta = !1, refs = !1, drawn = !1;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    if (!line) continue;
    if (/^##\s+/.test(line)) {
      if (heading = line.slice(3).trim(), refs = !!page3 && /^(原文與資料來源|資料來源|原文與來源|參考資料)$/.test(heading), refs && !drawn && !body.includes("::: ") && (drawn = !0, out.push(/* @__PURE__ */ jsx6(Graphic, { page: page3, body }, "visual"))), meta = /^(資料來源|參考資料|更正紀錄|更正記錄|更正說明|更新紀錄)/.test(heading), out.push(/* @__PURE__ */ jsx6("h2", { id: "part-" + i, className: meta ? "ed-meta" : void 0, children: heading }, i)), refs) {
        let end = i + 1;
        for (; end < lines.length && !/^##+\s+/.test(lines[end].trim()); ) end++;
        let html = renderPublicSourceBody({ publicPage: page3, heading, paragraphs: lines.slice(i + 1, end) });
        html && (out.push(/* @__PURE__ */ jsx6("div", { dangerouslySetInnerHTML: { __html: html } }, "links" + i)), i = end - 1);
      }
      continue;
    }
    if (page3) {
      if (line.startsWith("::: ")) {
        let j2 = i + 1;
        for (; j2 < lines.length && lines[j2].trim() !== ":::"; ) j2++;
        let v = parseChart(lines.slice(i, j2).join(`
`));
        if (v && j2 < lines.length) {
          out.push(/* @__PURE__ */ jsx6(Chart, { v }, i)), i = j2;
          continue;
        }
      }
      let pic = images.find((x) => line === "[\u63D2\u5716 " + x.id + "]");
      if (pic) {
        out.push(/* @__PURE__ */ jsxs6("figure", { className: "illustration20", children: [
          /* @__PURE__ */ jsx6("img", { loading: "lazy", decoding: "async", src: pic.src, alt: pic.alt }),
          /* @__PURE__ */ jsxs6("figcaption", { children: [
            pic.caption,
            " ",
            pic.url ? /* @__PURE__ */ jsxs6("a", { href: pic.url, target: "_blank", rel: "noopener noreferrer", children: [
              pic.credit || "\u5716\u7247\u4F86\u6E90",
              " \u2197"
            ] }) : pic.credit
          ] })
        ] }, i));
        continue;
      }
      let j = i + 1;
      for (; j < lines.length && !lines[j].trim(); ) j++;
      if (https(line) || refs && !line.startsWith("\u8CC7\u6599\u67E5\u6838\u6642\u9593") && https(lines[j]?.trim() || "")) {
        let single = https(line);
        out.push(/* @__PURE__ */ jsx6("div", { className: "qm-sources", children: /* @__PURE__ */ jsx6(Source, { url: single ? line : lines[j].trim(), label: single ? "" : line }) }, i)), single || (i = j);
        continue;
      }
    }
    if (/^###\s+/.test(line)) {
      out.push(/* @__PURE__ */ jsx6("h3", { children: line.slice(4) }, i));
      continue;
    }
    let header = cells(line), rule = cells(lines[i + 1] || "");
    if (header.length >= 2 && header.every(Boolean) && header.length === rule.length && rule.every((x) => /^:?-{3,}:?$/.test(x)) && cells(lines[i + 2] || "").length === header.length) {
      let rows = [], start = i++;
      for (; i + 1 < lines.length && cells(lines[i + 1]).length === header.length; ) rows.push(cells(lines[++i]));
      out.push(/* @__PURE__ */ jsx6("div", { role: "region", "aria-label": heading || "\u8CFD\u4E8B\u6578\u64DA", className: "ed-table", tabIndex: 0, children: /* @__PURE__ */ jsxs6("table", { children: [
        /* @__PURE__ */ jsxs6("caption", { children: [
          heading || "\u8CFD\u4E8B\u6578\u64DA",
          " \xB7 \u8868\u683C\u53EF\u5DE6\u53F3\u6ED1\u52D5"
        ] }),
        /* @__PURE__ */ jsx6("thead", { children: /* @__PURE__ */ jsx6("tr", { children: header.map((v, k) => /* @__PURE__ */ jsx6("th", { scope: "col", children: v }, k)) }) }),
        /* @__PURE__ */ jsx6("tbody", { children: rows.map((row2, j) => /* @__PURE__ */ jsx6("tr", { children: row2.map((v, k) => k ? /* @__PURE__ */ jsx6("td", { children: v }, k) : /* @__PURE__ */ jsx6("th", { scope: "row", children: v }, k)) }, j)) })
      ] }) }, start));
      continue;
    }
    let source2 = /^https:\/\/(www\.nba\.com|statsdmz\.nba\.com|www\.mlb\.com)\/\S+$/.test(line);
    out.push(/* @__PURE__ */ jsx6("p", { className: meta || source2 ? "ed-note" : void 0, children: source2 ? /* @__PURE__ */ jsx6("a", { href: line, rel: "noreferrer", children: line }) : lines[i] }, i));
  }
  return /* @__PURE__ */ jsx6(Fragment3, { children: out });
}
var init_ReadingBody = __esm({
  "server/ReadingBody.tsx"() {
    "use strict";
    init_Figures20();
    init_Visual20();
    init_media20();
    init_chart20();
    init_section();
  }
});

// shared/articles.ts
function section(league) {
  let key2 = league.toLowerCase();
  return ["soccer", "worldcup2026", "football"].includes(key2) ? "football" : ["nba", "mlb", "wnba", "npb"].includes(key2) ? key2 : "analysis";
}
var columns, sections, init_articles = __esm({
  "shared/articles.ts"() {
    "use strict";
    columns = {
      classroom: "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78\u6559\u5BA4",
      injuries: "NBA\u50B7\u5175\u7814\u7A76\u5BA4",
      tactics: "\u7403\u968A\u653B\u9632\u5206\u6790",
      bullpen: "\u68D2\u7403\u6295\u624B\u8207\u725B\u68DA\u7814\u7A76",
      review: "\u8CFD\u5F8C\u6AA2\u8A0E",
      metrics: "\u7C43\u7403\u9032\u968E\u6578\u64DA\u6559\u5B78"
    }, sections = {
      nba: "NBA",
      mlb: "MLB",
      npb: "NPB",
      wnba: "WNBA",
      football: "\u8DB3\u7403",
      analysis: "\u7D9C\u5408\u5206\u6790",
      ...columns
    };
  }
});

// shared/find06.ts
function includesQuery(q, value) {
  if (!q.trim()) return !0;
  let terms = clean2(q).split(" "), text2 = clean2(expand(value));
  return !!terms[0] && terms.every((t2) => /^[a-z]{1,4}$/.test(t2) ? text2.split(" ").includes(t2) : text2.includes(t2));
}
var clean2, init_find06 = __esm({
  "shared/find06.ts"() {
    "use strict";
    init_desk();
    clean2 = (s) => fold(s).normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").replace(new RegExp("[^\\p{L}\\p{N}]+", "gu"), " ").trim();
  }
});

// server/Search06.tsx
import { Fragment as Fragment4, jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
function Search06({ posts, records, q, kind, page: page3 }) {
  let groups2 = ["\u6240\u6709\u7D50\u679C", "\u8CFD\u4E8B\u5206\u6790", "\u77E5\u8B58\u5C08\u6B04", "\u516C\u958B\u6230\u7E3E"], choice = groups2.findIndex((_, i) => String(i) === kind), hits = posts.filter((p) => includesQuery(q, [p.title, p.summary, p.body, p.category].join(" "))).map((p) => ({
    group: p.path.startsWith("/articles/p-") ? 1 : 2,
    title: p.title,
    url: p.path,
    info: p.date.toLocaleDateString("zh-TW", { timeZone: "Asia/Taipei" })
  }));
  for (let r of records) {
    let title = r.awayTeam + " @ " + r.homeTeam;
    includesQuery(q, [r.league, title, r.gameDate].join(" ")) && hits.push({ group: 3, title, url: "/record?q=" + encodeURIComponent(title), info: [r.gameDate, r.league, RECORD_RESULTS[r.result].label].join(" \xB7 ") });
  }
  let link = (i, n = 1) => "/search?" + new URLSearchParams({ q, kind: String(i), page: String(n) });
  return /* @__PURE__ */ jsxs7("html", { lang: "zh-Hant", children: [
    /* @__PURE__ */ jsxs7("head", { children: [
      /* @__PURE__ */ jsx7("meta", { charSet: "utf-8" }),
      /* @__PURE__ */ jsx7("meta", { name: "viewport", content: "width=device-width,initial-scale=1" }),
      /* @__PURE__ */ jsx7("title", { children: "\u7AD9\u5167\u641C\u5C0B\uFF5C\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78" }),
      /* @__PURE__ */ jsx7("meta", { name: "robots", content: "noindex, follow" }),
      /* @__PURE__ */ jsx7("link", { rel: "canonical", href: "https://qmaoball.com/search" }),
      /* @__PURE__ */ jsx7("link", { rel: "stylesheet", href: "/reading.css" }),
      /* @__PURE__ */ jsx7("link", { rel: "stylesheet", href: "/qm11.css?v=22" }),
      /* @__PURE__ */ jsx7("link", { rel: "stylesheet", href: "/v06.css?v=54" }),
      /* @__PURE__ */ jsx7("script", { defer: !0, src: "/connect31.js?v=51" }),
      /* @__PURE__ */ jsx7("script", { defer: !0, src: "/read14.js?v=53" })
    ] }),
    /* @__PURE__ */ jsxs7("body", { "data-qm-safe": "", "data-qm-reader": "", children: [
      /* @__PURE__ */ jsx7(Mast, {}),
      /* @__PURE__ */ jsxs7("main", { id: "find06", children: [
        /* @__PURE__ */ jsx7("h1", { children: "\u7AD9\u5167\u641C\u5C0B" }),
        /* @__PURE__ */ jsxs7("form", { action: "/search", children: [
          /* @__PURE__ */ jsx7("input", { type: "search", name: "q", maxLength: 80, defaultValue: q, "aria-label": "\u7403\u968A\u6216\u95DC\u9375\u5B57", placeholder: "\u641C\u5C0B\u7403\u968A\u3001\u7403\u54E1\u6216\u95DC\u9375\u5B57" }),
          /* @__PURE__ */ jsx7("button", { children: "\u641C\u5C0B" }),
          /* @__PURE__ */ jsx7("a", { href: "/search", children: "\u6E05\u9664" })
        ] }),
        q ? /* @__PURE__ */ jsxs7(Fragment4, { children: [
          /* @__PURE__ */ jsx7("nav", { children: groups2.map((name, i) => /* @__PURE__ */ jsxs7("a", { href: link(i), "aria-current": Math.max(choice, 0) === i ? "page" : void 0, children: [
            name,
            " ",
            hits.filter((h) => !i || h.group === i).length
          ] }, name)) }),
          !hits.length && /* @__PURE__ */ jsx7("p", { children: "\u6C92\u6709\u7B26\u5408\u7684\u7D50\u679C\uFF0C\u8ACB\u66F4\u63DB\u95DC\u9375\u5B57\u6216\u6E05\u9664\u641C\u5C0B\u3002" }),
          groups2.map((name, i) => {
            if (!i || choice > 0 && choice !== i) return null;
            let rows = hits.filter((h) => h.group === i), limit = choice > 0 ? 18 : 4, n = Math.min(Math.max(1, Math.ceil(rows.length / limit)), choice > 0 ? page3 : 1);
            return !rows.length && choice <= 0 ? null : /* @__PURE__ */ jsxs7("section", { children: [
              /* @__PURE__ */ jsxs7("h2", { children: [
                name,
                " \xB7 ",
                rows.length
              ] }),
              !rows.length && /* @__PURE__ */ jsx7("p", { children: "\u9019\u500B\u5206\u985E\u6C92\u6709\u7B26\u5408\u7684\u7D50\u679C\u3002" }),
              rows.slice((n - 1) * limit, n * limit).map((r) => /* @__PURE__ */ jsxs7("a", { className: "hit06", href: r.url, children: [
                /* @__PURE__ */ jsx7("small", { children: r.info }),
                r.title,
                " \u2197"
              ] }, r.url + r.info + hits.indexOf(r))),
              n > 1 && /* @__PURE__ */ jsx7("a", { href: link(i, n - 1), children: "\u2190 \u4E0A\u4E00\u9801" }),
              " ",
              rows.length > n * limit && /* @__PURE__ */ jsxs7("a", { href: link(i, choice > 0 ? n + 1 : 1), children: [
                choice > 0 ? "\u4E0B\u4E00\u9801" : "\u67E5\u770B\u5168\u90E8" + name,
                " \u2192"
              ] })
            ] }, name);
          })
        ] }) : /* @__PURE__ */ jsx7("p", { children: "\u53EF\u641C\u5C0B\u516C\u958B\u8CFD\u4E8B\u5206\u6790\u3001\u77E5\u8B58\u5C08\u6B04\u8207\u6230\u7E3E\uFF0C\u8A66\u8A66\u300C\u6E56\u4EBA\u300D\u6216\u300CLAL\u300D\u3002" })
      ] })
    ] })
  ] });
}
var init_Search06 = __esm({
  "server/Search06.tsx"() {
    "use strict";
    init_Reader();
    init_find06();
    init_publicRecord();
  }
});

// server/articles.tsx
var articles_exports = {};
__export(articles_exports, {
  build: () => build,
  gameState: () => gameState,
  homeShell: () => homeShell,
  matchLead: () => matchLead,
  registerArticles: () => registerArticles,
  siblingSections61: () => siblingSections61,
  upcoming65: () => upcoming65
});
import React3 from "react";
import { createHash as createHash2 } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { Fragment as Fragment5, jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function reviewedAlias(data) {
  let pair = data.picks.filter((p) => p.isPublished === !0 && p.isPublic === !0 && p.isTest === !1 && (p.id < 402 || p.id > 1289) && p.analysis.length < 512 && createHash2("sha256").update(p.analysis.replace(/\s/g, "")).digest("hex") === "70d37c67c5247ca1c5020e5fd81b22f3c96508f4d9c7c9b113b5bad8b4e60b3d");
  if (pair.length !== 2) return;
  let game = (p) => JSON.stringify([p.gameDate, p.gameTime, p.league, p.homeTeam, p.awayTeam, p.pickType, p.pickDirection]);
  if (game(pair[0]) !== game(pair[1])) return;
  let [primary, other] = pair.sort((a, b) => +a.createdAt - +b.createdAt || a.id - b.id);
  return { from: other.id, to: primary.id };
}
function prose(text2) {
  return text2.replace(/^賽前原文[：:]\s*(?:https:\/\/qmaoball\.com)?\/articles\/p-[1-9]\d*\s*\r?\n對應賽事[：:][^\n]+\n/, "").trim();
}
function build(data, alias = reviewedAlias(data)) {
  return [
    ...data.picks.filter((p) => p.id !== alias?.from && p.isPublic === !0 && (p.id < 402 || p.id > 1289)).map((p) => ({
      ...p,
      path: "/articles/p-" + p.id,
      category: section(p.league),
      eventTime: p.gameTime ? p.gameDate + " " + p.gameTime : "",
      modified: p.contentEditedAt ?? p.createdAt,
      body: p.analysis,
      title: p.title48 || p.gameDate + " " + p.league + "\uFF5C" + p.awayTeam + " vs " + p.homeTeam + " \u8CFD\u4E8B\u5206\u6790",
      note: [p.pickDirection, p.format57 === "solo" && p.market48 && p.pickDirection.includes(p.market48) ? "" : p.market48].filter(Boolean).join(p.format57 === "solo" ? " " : "\u3000")
    })),
    ...data.posts.filter((p) => Object.hasOwn(columns, p.category)).map((p) => ({ ...p, ...unpack(p.body), body: plain20(unpack(p.body).text), modified: p.updatedAt, eventTime: "", path: "/articles/g-" + p.id, note: "" }))
  ].filter((p) => p.isPublished === !0 && p.isTest === !1 && (p.category === "review" ? prose(p.body) : p.body).replace(/^##\s+.*$/gm, "").trim() && p.title.trim()).map((p) => ({
    ...p,
    date: p.publishedAt ?? p.createdAt,
    updatedAt: new Date(Math.max(+(p.publishedAt ?? p.createdAt), +p.modified)),
    headline: p.title,
    summary: "edition48" in p && p.edition48 ? publicLead(p.body, p.title, p.league, p.awayTeam, p.homeTeam) : p.seoDescription?.trim() || publicLead(p.category === "review" ? prose(p.body) : p.body, p.title) || p.title + "\uFF5C" + Array.from(
      (p.category === "review" ? prose(p.body) : p.body).replace(/^##\s+/gm, "").replace(/\s+/g, " ").trim()
    ).slice(0, 130).join("")
  })).sort((a, b) => +b.date - +a.date || b.id - a.id);
}
function viewsFor(posts) {
  let byPath = new Map(posts.map((p) => [p.path, p]));
  return listViews(posts.map((p) => ({
    path: p.path,
    title: p.title,
    body: p.category === "review" ? prose(p.body) : p.body,
    description: p.summary,
    section: sections[p.category],
    gameDayTW: "gameDate" in p ? p.gameDate : void 0,
    publishedAt: p.publishedAt?.toISOString(),
    createdAt: p.createdAt.toISOString(),
    allowedByServer: p.isPublished && !p.isTest && ("isPublic" in p ? p.isPublic : Object.hasOwn(columns, p.category)),
    isPublic: "isPublic" in p ? p.isPublic : p.isPublished,
    published: p.isPublished,
    isTest: p.isTest,
    withdrawn: !p.isPublished
  }))).map((v) => {
    let p = byPath.get(v.path);
    if ("edition48" in p && p.edition48 && (!p.note || p.format57)) {
      let lead = p.summary;
      return { ...v, title: p.title, league: p.league, gameDay: p.gameDate, lead, fixture50: `${p.awayTeam}\uFF08\u5BA2\uFF09\u5C0D ${p.homeTeam}\uFF08\u4E3B\uFF09`, kick50: p.eventTime, state50: status48(p) };
    }
    let line = [p.seoDescription, ...p.body.split(/\r?\n/)].map((t2) => t2?.trim()).find((t2) => t2 && t2 !== v.title && !/^(#|\||賽前原文|對應賽事)|https?:\/\/|[<>]/i.test(t2)), raw = Array.from(line || "");
    return "edition48" in p && p.edition48 ? { ...v, lead: p.summary } : { ...v, lead: v.lead || raw.slice(0, 72).join("") + (raw.length > 72 ? "\u2026" : "") };
  });
}
function List({ posts }) {
  return posts.length ? /* @__PURE__ */ jsx8(Cards, { items: viewsFor(posts) }) : null;
}
function schema2(value) {
  return /* @__PURE__ */ jsx8(
    "script",
    {
      type: "application/ld+json",
      dangerouslySetInnerHTML: {
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value
        }).replace(/</g, "\\u003c")
      }
    }
  );
}
function matches(post2, f) {
  if (f.kind !== "all" && kindOf(post2) !== f.kind) return !1;
  if (!f.q) return !0;
  let hay = expand([post2.title, post2.seoTitle, post2.summary, sections[post2.category], post2.category, post2.body].join(" "));
  return fold(f.q).split(" ").every((word) => /^[a-z]{2,4}$/.test(word) ? hay.split(/[^a-z0-9]+/).includes(word) : hay.includes(word));
}
function pairsFor(post2, all) {
  let pair = (game, review) => {
    if (!("gameDate" in game) || review.category !== "review") return !1;
    let lines = review.body.slice(0, 512).split(/\r?\n/).slice(0, 2).map((x) => x.trim()), refs = lines.filter((x) => /^賽前原文[：:]/.test(x)), events = lines.filter((x) => /^對應賽事[：:]/.test(x));
    return lines.join("").length < 500 && refs.length === 1 && events.length === 1 && refs[0].replace(/^賽前原文[：:]\s*(?:https:\/\/qmaoball\.com)?/, "") === game.path && events[0].replace(/^對應賽事[：:]\s*/, "") === game.title.replace(/ 賽事分析$/, "");
  };
  return all.filter((x) => x !== post2 && (pair(post2, x) || pair(x, post2)));
}
function teamsOf(p) {
  return "homeTeam" in p ? [p.homeTeam, p.awayTeam].filter((v) => typeof v == "string" && !!v.trim()) : [];
}
function teamIndex(all) {
  let map = /* @__PURE__ */ new Map();
  for (let p of all) for (let n of Array.from(new Set(teamsOf(p))))
    map.has(n) || map.set(n, []), map.get(n).push(p);
  return Array.from(map).filter(([, posts]) => posts.length >= 2);
}
function neighbors61(p, all, key2) {
  let pairs = p ? pairsFor(p, all).slice(0, 1) : [], candidates = all.filter((t2) => t2 !== p && !pairs.includes(t2)), group = all.filter((t2) => t2.category === key2), idx = p ? group.indexOf(p) : -1, adjacent = p ? [group[idx + 1], group[idx - 1]] : [], chosen = p && "related" in p ? candidates.find((t2) => !adjacent.includes(t2) && t2.path === "/articles/" + p.related) : void 0, pool2 = candidates.filter((t2) => !adjacent.includes(t2) && t2 !== chosen), related = p ? pool2.filter((t2) => teamsOf(p).some((n) => teamsOf(t2).includes(n))).slice(0, 2) : [], same = pool2.filter((t2) => t2.category === key2 && !related.includes(t2)).slice(0, Math.max(0, 4 - related.length - +!!chosen - pairs.length));
  return { pairs, adjacent, chosen, same, related };
}
async function siblingSections61(path4) {
  let all = build(await articlesData(path4)), p = all.find((t2) => t2.path === path4);
  if (!p) throw Error("Missing public article");
  let { chosen, same, related } = neighbors61(p, all, p.category), section2 = (title, posts) => posts.length && posts.every((t2) => t2.path !== path4) ? renderToStaticMarkup(/* @__PURE__ */ jsxs8(Fragment5, { children: [
    /* @__PURE__ */ jsx8("h2", { children: title }),
    /* @__PURE__ */ jsx8(List, { posts })
  ] })) : "";
  return [section2("\u7DE8\u8F2F\u9078\u8B80", chosen ? [chosen] : []), section2("\u540C\u5206\u985E\u6587\u7AE0", same), section2("\u540C\u7403\u968A\u5206\u6790", related)].filter(Boolean);
}
function page2(path4, all, p, key2, offset, filter, team = "") {
  let label = team ? team + "\uFF5C\u8CFD\u4E8B\u5206\u6790" : sections[key2] || "\u8CFD\u4E8B\u5206\u6790\u8207\u77E5\u8B58\u5C08\u6B04", custom = !!(filter.q || filter.old || filter.kind !== "all"), items = all.filter((t2) => (!team || teamsOf(t2).includes(team)) && (!key2 || key2 === t2.category) && matches(t2, filter));
  filter.old && items.reverse();
  let params = new URLSearchParams();
  filter.q && params.set("q", filter.q), filter.kind !== "all" && params.set("kind", filter.kind), filter.old && params.set("sort", "old");
  let suffix = custom ? "?" + params.toString() : "", url = base + (custom ? path4.replace(/\/page\/\d+$/, "") : path4), title = p?.seoTitle?.trim() || (p?.title || label + (offset ? " \u7B2C " + (offset / 18 + 1) + " \u9801" : "")) + "\uFF5C" + brand, desc2 = p?.summary || label + (offset ? " \u7B2C " + (offset / 18 + 1) + " \u9801" : "") + "\uFF5C" + (topics[key2] || "\u5F9E\u6BD4\u8CFD\u7BC0\u594F\u3001\u653B\u9632\u914D\u7F6E\u8207\u7403\u54E1\u8F2A\u66FF\uFF0C\u8B80\u61C2\u6578\u5B57\u80CC\u5F8C\u7684\u6230\u8853\u9078\u64C7\u3002"), crumbs = [
    ["\u9996\u9801", "/"],
    ["\u6587\u7AE0", "/articles"],
    ...team ? [[label, teamPath(team)]] : [],
    ...key2 ? [[label, "/articles/" + key2]] : [],
    ...p ? [[p.title, path4]] : []
  ], { pairs, adjacent, chosen, same, related } = neighbors61(p, all, key2), raw = p && "text" in p ? p.text : p?.body || "", body = p && "format57" in p && p.format57 ? p.body : p && "edition48" in p && p.edition48 ? displayBody(raw, p) : p?.category === "review" ? prose(raw) : raw, heads = body.trim().split(/\r?\n/).map((s, i) => ({ s: s.trim(), i })).filter((x) => /^##\s+/.test(x.s)), cover = p && "cover" in p ? p.cover : "", social = cover ? base + (cover === "court" ? "/court.webp" : "/avatar-576.webp?v=35490c11f19e") : image, teamLinks = teamIndex(all).filter(([n, posts]) => p ? teamsOf(p).includes(n) : !team && (!key2 || posts.some((t2) => t2.category === key2))), link = encodeURIComponent(url), facets = new URLSearchParams(params);
  facets.delete("kind");
  let facet = facets.toString() ? "?" + facets : "", archive = team ? teamPath(team) : "/articles" + (key2 ? "/" + key2 : "");
  return "<!doctype html>" + renderToStaticMarkup(
    /* @__PURE__ */ jsxs8("html", { lang: "zh-Hant-TW", children: [
      /* @__PURE__ */ jsxs8("head", { children: [
        /* @__PURE__ */ jsx8("meta", { charSet: "utf-8" }),
        /* @__PURE__ */ jsx8("meta", { name: "viewport", content: "width=device-width,initial-scale=1, viewport-fit=cover" }),
        /* @__PURE__ */ jsx8("script", { defer: !0, src: "/read14.js?v=53" }),
        /* @__PURE__ */ jsx8("title", { children: title }),
        /* @__PURE__ */ jsx8("meta", { name: "description", content: desc2 }),
        /* @__PURE__ */ jsx8("link", { rel: "canonical", href: url }),
        (custom || !items.length) && /* @__PURE__ */ jsx8("meta", { name: "robots", content: "noindex, follow" }),
        /* @__PURE__ */ jsx8("link", { rel: "stylesheet", href: "/reading.css" }),
        /* @__PURE__ */ jsx8("link", { rel: "stylesheet", href: "/qm11.css?v=22" }),
        /* @__PURE__ */ jsx8("link", { rel: "stylesheet", href: "/v06.css?v=58" }),
        /* @__PURE__ */ jsx8("script", { defer: !0, src: "/connect31.js?v=51" }),
        p?.path.startsWith("/articles/g-") && /* @__PURE__ */ jsx8("link", { rel: "stylesheet", href: "/sources20.css?v=20" }),
        Object.entries({
          title,
          description: desc2,
          url,
          type: p ? "article" : "website",
          image: social,
          site_name: brand,
          locale: "zh_TW"
        }).map(([k, v]) => /* @__PURE__ */ jsx8("meta", { property: "og:" + k, content: v }, k)),
        /* @__PURE__ */ jsx8("meta", { name: "twitter:description", content: desc2 }),
        /* @__PURE__ */ jsx8("meta", { name: "twitter:card", content: "summary_large_image" }),
        schema2({
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([name, href], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: base + href
          }))
        }),
        p && /* @__PURE__ */ jsxs8(Fragment5, { children: [
          /* @__PURE__ */ jsx8("meta", { name: "author", content: "\u6372\u6BDB\u53D4" }),
          p.publishedAt && /* @__PURE__ */ jsx8("meta", { property: "article:published_time", content: p.date.toISOString() }),
          /* @__PURE__ */ jsx8(
            "meta",
            {
              property: "article:modified_time",
              content: p.updatedAt.toISOString()
            }
          ),
          schema2({
            "@type": "Article",
            headline: p.headline,
            description: desc2,
            image: [social],
            mainEntityOfPage: url,
            url,
            articleSection: label,
            inLanguage: "zh-Hant-TW",
            datePublished: p.publishedAt?.toISOString(),
            dateModified: p.updatedAt.toISOString(),
            author: { "@type": "Person", name: "\u6372\u6BDB\u53D4", url: base + "/" },
            publisher: {
              "@type": "Organization",
              name: brand,
              url: base + "/"
            }
          })
        ] })
      ] }),
      /* @__PURE__ */ jsxs8("body", { id: "top", "data-qm-reader": "", "data-qm-safe": "", children: [
        /* @__PURE__ */ jsx8(Mast, {}),
        /* @__PURE__ */ jsxs8("main", { "data-topic": p?.category, className: p ? "story22" : filter.kind === "learn" ? "archive22 learn22" : "archive22", children: [
          /* @__PURE__ */ jsx8("nav", { "aria-label": "\u9EB5\u5305\u5C51", children: crumbs.slice(0, p ? -1 : void 0).map(([name, href], i) => /* @__PURE__ */ jsxs8(React3.Fragment, { children: [
            i > 0 ? "\u3000/\u3000" : "",
            /* @__PURE__ */ jsx8("a", { href, children: name })
          ] }, href)) }),
          p ? /* @__PURE__ */ jsxs8(Fragment5, { children: [
            /* @__PURE__ */ jsxs8("article", { className: "edition48" in p && p.edition48 ? "game54" : void 0, children: [
              /* @__PURE__ */ jsxs8("small", { children: [
                /* @__PURE__ */ jsx8("b", { children: label }),
                "\u3000\uFF0F\u3000\u7D04",
                " ",
                Math.max(1, Math.ceil(body.replace(/\s/g, "").length / 400)),
                " \u5206\u9418\u95B1\u8B80"
              ] }),
              "edition48" in p && p.edition48 ? /* @__PURE__ */ jsx8("h1", { className: "qm-headline", children: p.title.split(/([｜|].{1,2})/g).map((t2, i) => i % 2 ? /* @__PURE__ */ jsx8("span", { style: { whiteSpace: "nowrap" }, children: t2 }, i) : t2) }) : /* @__PURE__ */ jsx8(StoryHeading, { v: viewsFor([p])[0] ?? { title: p.title } }),
              !p.note && p.seoDescription?.trim() && p.seoDescription.trim() !== p.title && !body.trimStart().startsWith(p.seoDescription.trim()) && !/https?:\/\//i.test(p.seoDescription) && /* @__PURE__ */ jsx8("p", { className: "deck22", children: p.seoDescription }),
              /* @__PURE__ */ jsxs8("div", { className: "tools06", children: [
                /* @__PURE__ */ jsx8("button", { "aria-pressed": "true", "data-size": "normal", children: "\u6A19\u6E96" }),
                /* @__PURE__ */ jsx8("button", { "aria-pressed": "false", "data-size": "large", children: "\u52A0\u5927" }),
                /* @__PURE__ */ jsx8("button", { "data-link06": "", children: "\u8907\u88FD\u539F\u6587\u9023\u7D50" }),
                /* @__PURE__ */ jsx8("span", { role: "status" }),
                /* @__PURE__ */ jsx8("input", { hidden: !0, readOnly: !0, "aria-label": "\u624B\u52D5\u8907\u88FD\u539F\u6587\u7DB2\u5740", value: url })
              ] }),
              /* @__PURE__ */ jsx8(Timeline, { author: "\u6372\u6BDB\u53D4", created: stamp2(p.createdAt), published: p.publishedAt ? stamp2(p.publishedAt) : void 0, updated: fmt.format(p.updatedAt) !== fmt.format(p.date) ? stamp2(p.updatedAt) : void 0 }),
              "edition48" in p && p.edition48 ? /* @__PURE__ */ jsxs8("div", { className: "info54", children: [
                /* @__PURE__ */ jsxs8("div", { children: [
                  /* @__PURE__ */ jsxs8("span", { children: [
                    p.awayTeam,
                    "\uFF08\u5BA2\uFF09"
                  ] }),
                  "\u5C0D ",
                  /* @__PURE__ */ jsxs8("span", { children: [
                    p.homeTeam,
                    "\uFF08\u4E3B\uFF09"
                  ] })
                ] }),
                /* @__PURE__ */ jsxs8("div", { children: [
                  /* @__PURE__ */ jsxs8("span", { children: [
                    p.league,
                    " \xB7 ",
                    p.format57 === "solo" ? "\u7368\u7ACB\u8CFD\u4E8B\u6587\u7AE0" : p.format57 === "long" ? "\u9577\u5F71\u7247\u89C0\u9EDE\u6587" : p.format57 === "short" ? "\u77ED\u5F71\u7247\u7DB2\u7AD9\u6587" : p.edition48 === "member" ? "\u6703\u54E1\u5C08\u5C6C\u63A8\u85A6" : "\u6BCF\u65E5\u516C\u63A8"
                  ] }),
                  /* @__PURE__ */ jsx8("b", { children: status48(p) }),
                  p.eventTime && /* @__PURE__ */ jsxs8("span", { children: [
                    "\u53F0\u7063\u6642\u9593 ",
                    p.eventTime
                  ] }),
                  p.score48 && /* @__PURE__ */ jsxs8("span", { children: [
                    p.score48,
                    " \xB7 ",
                    { win: "\u904E\u76E4", lose: "\u672A\u904E", push: "\u8D70\u6C34", half_win: "\u534A\u8D0F", half_lose: "\u534A\u8F38", pending: "\u672A\u7D50\u7B97" }[p.result]
                  ] })
                ] })
              ] }) : p.eventTime && /* @__PURE__ */ jsxs8("p", { children: [
                "\u53F0\u7063\u958B\u8CFD\u6642\u9593 ",
                p.eventTime
              ] }),
              p.note && /* @__PURE__ */ jsxs8("aside", { children: [
                "\u672C\u5834\u89C0\u9EDE\u3000",
                /* @__PURE__ */ jsx8("strong", { children: p.note })
              ] }),
              "edition48" in p && p.edition48 && (!p.note || p.format57) ? /* @__PURE__ */ jsx8("div", { className: "prose51", children: body.split(/\r?\n/).filter((line) => line.trim()).map((line, i) => !p.format57 && i === 0 && line.trim() === p.title.trim() ? null : /* @__PURE__ */ jsx8("p", { children: line }, i)) }) : /* @__PURE__ */ jsxs8(Fragment5, { children: [
                !p.body.trimStart().startsWith("## ") && /* @__PURE__ */ jsx8("h2", { children: p.note ? "\u8CFD\u4E8B\u62C6\u89E3" : "\u89C0\u5BDF\u91CD\u9EDE" }),
                body.length > 600 && heads.length > 1 && /* @__PURE__ */ jsxs8("details", { className: "contents14", children: [
                  /* @__PURE__ */ jsxs8("summary", { children: [
                    "\u672C\u7BC7\u76EE\u9304 \xB7 ",
                    heads.length,
                    " \u7BC0"
                  ] }),
                  heads.map((x) => /* @__PURE__ */ jsx8("a", { href: "#part-" + x.i, children: x.s.slice(3) }, x.i))
                ] }),
                /* @__PURE__ */ jsx8(ReadingBody, { body, page: p.path.startsWith("/articles/g-") ? url : void 0, images: "images" in p ? p.images : [] })
              ] }),
              "format57" in p && (p.format57 === "long" || p.format57 === "short") ? /* @__PURE__ */ jsx8(VideoInvite, { format: p.format57 }) : /* @__PURE__ */ jsx8(ArticleInvite, { pregame: "edition48" in p && !!p.edition48 && status48(p) === "\u672A\u958B\u8CFD", kind: p.category === "review" ? "review" : p.path.startsWith("/articles/g-") ? "knowledge" : "game" }),
              "gameDate" in p && p.path.startsWith("/articles/p-") && p.category !== "review" && p.result === "pending" && status48(p) === "\u672A\u958B\u8CFD" && /* @__PURE__ */ jsx8(PregameHint, {}),
              pairs.map((t2) => /* @__PURE__ */ jsxs8("a", { className: "ed-pair", href: t2.path, children: [
                /* @__PURE__ */ jsxs8("b", { children: [
                  kindOf(t2) === "games" ? "\u56DE\u770B\u8CFD\u524D\u5206\u6790" : "\u63A5\u8457\u770B\u8CFD\u5F8C\u6AA2\u8A0E",
                  " \u2192"
                ] }),
                " ",
                t2.title
              ] }, t2.path)),
              /* @__PURE__ */ jsxs8("div", { className: "share", children: [
                /* @__PURE__ */ jsx8("button", { hidden: !0, "data-copy": "", children: "\u8907\u88FD\u9023\u7D50" }),
                /* @__PURE__ */ jsx8("button", { hidden: !0, "data-share": "", children: "\u5206\u4EAB\u6587\u7AE0" }),
                /* @__PURE__ */ jsx8("span", { role: "status" }),
                /* @__PURE__ */ jsx8(
                  "a",
                  {
                    href: "https://social-plugins.line.me/lineit/share?url=" + link,
                    children: "\u7528 LINE \u5206\u4EAB\u6587\u7AE0"
                  }
                ),
                /* @__PURE__ */ jsx8(
                  "a",
                  {
                    href: "https://www.facebook.com/sharer/sharer.php?u=" + link,
                    children: "Facebook"
                  }
                ),
                /* @__PURE__ */ jsx8(
                  "a",
                  {
                    href: "mailto:?subject=" + encodeURIComponent(p.title) + "&body=" + link,
                    children: "Email"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs8("nav", { className: "ed-back", "aria-label": "\u6587\u7AE0\u5C0E\u89BD", children: [
              /* @__PURE__ */ jsx8("a", { "data-list": "", href: "/articles", children: "\u2190 \u8FD4\u56DE\u6587\u7AE0\u4E2D\u5FC3" }),
              /* @__PURE__ */ jsxs8("a", { href: archive, children: [
                "\u66F4\u591A",
                label,
                " \u2192"
              ] }),
              /* @__PURE__ */ jsx8("a", { "data-up": "", href: "#top", children: "\u56DE\u9802\u90E8 \u2191" })
            ] }),
            adjacent.some(Boolean) && /* @__PURE__ */ jsx8("nav", { className: "adj14", children: adjacent.map((t2, i) => t2 && /* @__PURE__ */ jsxs8("a", { href: t2.path, children: [
              /* @__PURE__ */ jsx8("b", { children: i ? "\u4E0B\u4E00\u7BC7" : "\u4E0A\u4E00\u7BC7" }),
              t2.title
            ] }, t2.path)) }),
            chosen && /* @__PURE__ */ jsxs8(Fragment5, { children: [
              /* @__PURE__ */ jsx8("h2", { children: "\u7DE8\u8F2F\u9078\u8B80" }),
              /* @__PURE__ */ jsx8(List, { posts: [chosen] })
            ] }),
            !!same.length && /* @__PURE__ */ jsxs8(Fragment5, { children: [
              /* @__PURE__ */ jsx8("h2", { children: "\u540C\u5206\u985E\u6587\u7AE0" }),
              /* @__PURE__ */ jsx8(List, { posts: same })
            ] }),
            !!related.length && /* @__PURE__ */ jsxs8(Fragment5, { children: [
              /* @__PURE__ */ jsx8("h2", { children: "\u540C\u7403\u968A\u5206\u6790" }),
              /* @__PURE__ */ jsx8(List, { posts: related })
            ] })
          ] }) : /* @__PURE__ */ jsxs8(Fragment5, { children: [
            /* @__PURE__ */ jsx8("h1", { children: key2 ? label : filter.kind === "learn" ? "\u77E5\u8B58\u5C08\u6B04" : "\u6587\u7AE0\u4E2D\u5FC3" }),
            key2 && topics[key2] && /* @__PURE__ */ jsx8("p", { children: topics[key2] }),
            team && /* @__PURE__ */ jsxs8("p", { children: [
              "\u4F9D\u53F0\u7063\u6BD4\u8CFD\u65E5\u671F\u67E5\u627E\u5C0D\u624B\u8207\u8CFD\u524D\u539F\u6587\uFF0C\u5171 ",
              items.length,
              " \u7BC7\u516C\u958B\u5206\u6790\u3002"
            ] }),
            /* @__PURE__ */ jsxs8("form", { className: "ed-find", role: "search", method: "get", action: archive, children: [
              /* @__PURE__ */ jsx8("input", { type: "search", name: "q", "aria-label": "\u641C\u5C0B\u6587\u7AE0", maxLength: 80, defaultValue: filter.q, placeholder: filter.kind === "learn" ? "\u641C\u5C0B\u5C08\u6B04" : "\u7403\u968A\u3001\u7403\u54E1\u3001\u65E5\u671F\u6216\u95DC\u9375\u5B57" }),
              /* @__PURE__ */ jsxs8("select", { name: "sort", "aria-label": "\u6392\u5E8F", defaultValue: filter.old ? "old" : "new", children: [
                /* @__PURE__ */ jsx8("option", { value: "new", children: "\u6700\u65B0\u512A\u5148" }),
                /* @__PURE__ */ jsx8("option", { value: "old", children: "\u6700\u65E9\u512A\u5148" })
              ] }),
              !key2 && /* @__PURE__ */ jsx8("input", { type: "hidden", name: "kind", value: filter.kind }),
              /* @__PURE__ */ jsx8("button", { children: "\u641C\u5C0B" })
            ] }),
            /* @__PURE__ */ jsx8("nav", { className: "ed-types", "aria-label": "\u6587\u7AE0\u985E\u578B", children: Object.entries(kinds).map(([k, name]) => {
              let qp = new URLSearchParams(params);
              return qp.delete("kind"), k !== "all" && qp.set("kind", k), /* @__PURE__ */ jsx8("a", { "aria-current": (key2 ? k === (key2 === "review" ? "review" : Object.hasOwn(columns, key2) ? "learn" : "games") : filter.kind === k) ? "page" : void 0, href: "/articles" + (qp.toString() ? "?" + qp : ""), children: name }, k);
            }) }),
            filter.kind === "learn" ? /* @__PURE__ */ jsxs8("details", { className: "league22", children: [
              /* @__PURE__ */ jsx8("summary", { children: "\u4F9D\u806F\u76DF\u700F\u89BD" }),
              /* @__PURE__ */ jsx8("div", { className: "ed-sports", children: Object.entries(sections).filter(([k]) => !Object.hasOwn(columns, k) && (k === key2 || all.some((t2) => t2.category === k))).map(([k, v]) => /* @__PURE__ */ jsx8("a", { href: "/articles/" + k + facet, "aria-current": k === key2 ? "page" : void 0, children: v }, k)) })
            ] }) : /* @__PURE__ */ jsx8("div", { className: "ed-sports", children: Object.entries(sections).filter(([k]) => !Object.hasOwn(columns, k) && (k === key2 || all.some((t2) => t2.category === k))).map(([k, v]) => /* @__PURE__ */ jsx8("a", { href: "/articles/" + k + facet, "aria-current": k === key2 ? "page" : void 0, children: v }, k)) }),
            /* @__PURE__ */ jsxs8("section", { id: "columns", children: [
              /* @__PURE__ */ jsx8("h2", { children: "\u516D\u5927\u5C08\u6B04" }),
              /* @__PURE__ */ jsx8(Directory, { suffix: facet })
            ] }),
            /* @__PURE__ */ jsxs8("div", { className: "ed-results", children: [
              filter.kind === "learn" && /* @__PURE__ */ jsx8("h2", { children: filter.q ? "\u641C\u5C0B\u7D50\u679C" : filter.old ? "\u5C08\u6B04\u6587\u7AE0" : "\u6700\u65B0\u6587\u7AE0" }),
              /* @__PURE__ */ jsxs8("span", { children: [
                filter.q ? "\u300C" + filter.q + "\u300D \xB7 " : "",
                items.length,
                " \u7BC7\u6587\u7AE0"
              ] }),
              (custom || key2 || team) && /* @__PURE__ */ jsx8("a", { href: "/articles", children: "\u6E05\u9664\u7BE9\u9078" })
            ] }),
            !items.length && /* @__PURE__ */ jsx8("p", { children: filter.kind === "learn" && !filter.q ? "\u76EE\u524D\u9084\u6C92\u6709\u516C\u958B\u7684\u77E5\u8B58\u6559\u5B78\uFF0C\u6B61\u8FCE\u5148\u700F\u89BD\u4E0A\u65B9\u516D\u5927\u5206\u985E\u3002" : custom ? "\u6C92\u6709\u7B26\u5408\u7684\u6587\u7AE0\uFF0C\u8ACB\u8A66\u8A66\u8F03\u77ED\u7684\u95DC\u9375\u5B57\u6216\u5176\u4ED6\u5206\u985E\u3002" : "\u9019\u500B\u5206\u985E\u5C1A\u7121\u516C\u958B\u6587\u7AE0\u3002" }),
            /* @__PURE__ */ jsx8(List, { posts: items.slice(offset, offset + 18) }),
            /* @__PURE__ */ jsxs8("div", { className: "topics", children: [
              offset > 0 && /* @__PURE__ */ jsx8(
                "a",
                {
                  href: archive + (offset === 18 ? "" : "/page/" + offset / 18) + suffix,
                  children: "\u2190 \u4E0A\u4E00\u9801"
                }
              ),
              offset + 18 < items.length && /* @__PURE__ */ jsx8("a", { href: archive + "/page/" + (offset / 18 + 2) + suffix, children: "\u4E0B\u4E00\u9801 \u2192" })
            ] })
          ] }),
          !!teamLinks.length && /* @__PURE__ */ jsxs8("details", { className: "contents14", children: [
            /* @__PURE__ */ jsx8("summary", { children: "\u7403\u968A\u5C08\u984C" }),
            teamLinks.map(([n, posts]) => /* @__PURE__ */ jsxs8("a", { href: teamPath(n) + facet, children: [
              n,
              " \xB7 ",
              posts.length,
              " \u7BC7"
            ] }, n))
          ] }),
          /* @__PURE__ */ jsx8(Contact, { contactLink: /* @__PURE__ */ jsx8(Line, {}) })
        ] }),
        /* @__PURE__ */ jsxs8("footer", { children: [
          "\xA9 ",
          brand,
          "\u3000\xB7\u3000",
          /* @__PURE__ */ jsx8("a", { href: "/articles", children: "\u5168\u90E8\u6587\u7AE0" })
        ] })
      ] })
    ] })
  );
}
function registerArticles(app2, load2 = articlesData) {
  app2.get(["/search", "/articles", "/articles/*", "/sitemap.xml"], async (req, res) => {
    res.set("Cache-Control", "private, no-store, must-revalidate");
    try {
      let path4 = req.path;
      if (path4 !== path4.toLowerCase()) return res.redirect(301, path4.toLowerCase());
      if (path4.endsWith("/"))
        return res.redirect(301, path4.replace(/\/+$/, ""));
      let detail = /^\/articles\/[pg]-\d+$/.test(path4) || path4 === "/sitemap.xml", q = !detail && typeof req.query.q == "string" ? req.query.q.trim().slice(0, 80) : "", kind = !detail && typeof req.query.kind == "string" && Object.hasOwn(kinds, req.query.kind) ? req.query.kind : "all", filter = { q, kind, old: !detail && req.query.sort === "old" };
      if (path4 === "/search") {
        res.set("X-Robots-Tag", "noindex, follow");
        let [posts, records] = q ? await Promise.all([load2("/search", !0).then((d) => build(d).map((p2) => ({ title: p2.title, path: p2.path, category: sections[p2.category], date: p2.date, body: prose(p2.body), summary: p2.summary }))), getAllPublishedRecordPicks()]) : [[], []], pageNum = Number(req.query.page);
        return res.send("<!doctype html>" + renderToStaticMarkup(/* @__PURE__ */ jsx8(Search06, { posts, records, q, kind: String(req.query.kind), page: Number.isSafeInteger(pageNum) && pageNum > 0 ? pageNum : 1 })));
      }
      let data = await load2(path4, !!q), alias = reviewedAlias(data);
      if (alias && path4 === "/articles/p-" + alias.from) return res.redirect(302, "/articles/p-" + alias.to);
      let all = build(data, alias);
      if (path4 === "/sitemap.xml") {
        let paths = [
          "/",
          "/record",
          ...teamIndex(all).map(([n]) => teamPath(n)),
          ...all.length ? ["/articles"] : [],
          ...Array.from(new Set(all.map((p2) => "/articles/" + p2.category)))
        ], entry = (path5, date) => "<url><loc>" + base + path5 + "</loc>" + (date ? "<lastmod>" + date.toISOString() + "</lastmod>" : "") + "</url>";
        return res.type("application/xml").send(
          '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map((t2) => entry(t2)).join("") + all.map((t2) => entry(t2.path, t2.updatedAt)).join("") + "</urlset>"
        );
      }
      let p = all.find((t2) => t2.path === path4), team = path4.startsWith("/articles/team/") ? teamIndex(all).find(([n]) => teamPath(n) === path4.replace(/\/page\/\d+$/, ""))?.[0] : void 0, match = team ? /^\/articles\/team\/[a-f0-9]+()(?:\/page\/([1-9]\d*))?$/.exec(path4) : /^\/articles(?:\/([a-z]+))?(?:\/page\/([1-9]\d*))?$/.exec(
        path4
      ), key2 = p?.category || match?.[1] || "", offset = (Number(match?.[2] || 1) - 1) * 18;
      return !p && (!match || match[2] === "1" || key2 && !Object.hasOwn(sections, key2) || offset && offset >= all.filter((t2) => (!team || teamsOf(t2).includes(team)) && (!key2 || t2.category === key2) && matches(t2, filter)).length) ? res.status(404).set("X-Robots-Tag", "noindex").type("html").send('<html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>\u627E\u4E0D\u5230\u6587\u7AE0\uFF5C\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78</title><link rel="stylesheet" href="/reading.css"><main><h1>\u627E\u4E0D\u5230\u6587\u7AE0</h1><p>\u9019\u500B\u7DB2\u5740\u76EE\u524D\u6C92\u6709\u516C\u958B\u6587\u7AE0\u3002</p><a href="/articles">\u8FD4\u56DE\u6587\u7AE0\u4E2D\u5FC3 \u2192</a></main></html>') : res.type("html").send(page2(path4, all, p, key2, offset, filter, team));
    } catch {
      res.status(503).set("Retry-After", "120").send("\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002");
    }
  });
}
function status48(p) {
  return p.score48 ? "\u5DF2\u5B8C\u8CFD" : p.phase48 === "postponed" ? "\u5EF6\u671F" : p.phase48 === "cancelled" ? "\u53D6\u6D88" : p.phase48 === "live" ? "\u9032\u884C\u4E2D" : gameState("pending", p.gameDate, p.gameTime, (/* @__PURE__ */ new Date()).toISOString()) === "\u672A\u958B\u8CFD" ? "\u672A\u958B\u8CFD" : "\u5F85\u78BA\u8A8D";
}
function gameState(result, day2, time, now2) {
  if (["win", "lose", "push", "half_win", "half_lose"].includes(result)) return "\u5DF2\u5B8C\u8CFD";
  if (result !== "pending" || !/^\d{4}-\d\d-\d\d$/.test(day2)) return "\u5F85\u7D50\u7B97";
  let clock = time?.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
  return Date.parse(day2 + "T" + (clock ? clock[1].padStart(2, "0") + ":" + clock[2] : "00:00") + ":00+08:00") > Date.parse(now2) ? "\u672A\u958B\u8CFD" : "\u5F85\u7D50\u7B97";
}
function matchLead(body, away, home) {
  let names2 = [away, home].map((n) => n.trim()).filter((n) => n.length > 1), sentences = body.split(/\r?\n/).filter((s) => !/(https?:\/\/|^#|@|[<>])/.test(s)).flatMap((s) => s.match(/[^。！？!?]+[。！？!?]+[」』”’）】]*/g) ?? []).map((s) => s.trim()).filter((s) => s.length >= 10 && s.length <= 84), mentions = (s, n) => s.includes(n) || /^[一-鿿]+$/.test(n) && s.includes(n.slice(-2));
  return sentences.find((s) => names2.length === 2 && names2.every((n) => mentions(s, n))) || sentences.find((s) => names2.some((n) => mentions(s, n))) || "";
}
async function upcoming65() {
  return build(await articlesData()).filter((p) => "gameDate" in p && p.path.startsWith("/articles/p-") && (p.edition48 ? status48(p) : gameState(p.result, p.gameDate, p.gameTime, (/* @__PURE__ */ new Date()).toISOString())) === "\u672A\u958B\u8CFD").map((p) => p.path);
}
async function homeShell(shell, load2 = articlesData) {
  if (!shell.includes('<div id="root"></div>')) throw Error("missing homepage root");
  shell = shell.replace(/<title>[^<]*<\/title>/, "<title>" + homeTitle + "</title>").replace(/(<meta property="og:title" content=")[^"]*/, "$1" + homeTitle).replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, "$1" + homeDescription).replace("/v06.css?v=54", "/v06.css?v=69");
  let posts = build(await load2()), all = viewsFor(posts.filter((p) => p.path.startsWith("/articles/p-"))), stories = [], reviews = [], reserve = [];
  for (let p of posts) {
    if (!p.path.startsWith("/articles/g-") || !Object.hasOwn(subjects, p.category) || (p.category === "review" ? reviews.length === 2 : stories.length === 3)) continue;
    let v = viewsFor([p])[0];
    if (!v?.isNote) continue;
    let excerpt = [p.seoDescription, ...prose(p.body).split(/\r?\n/)].map((line) => line?.trim()).find((line) => line && line !== p.title && !/^(#|資料來源)|https?:\/\/|[<>]/i.test(line)), chars = Array.from(excerpt ?? ""), feed = p.category === "review" ? reviews : stories.some((item) => item.category === p.category) ? reserve : stories;
    if (!(feed.length >= (feed === reviews ? 2 : 3)) && (feed.push({
      date: (p.publishedAt ? "\u767C\u8868 " : "\u5EFA\u6A94 ") + fmt.format(p.date).slice(0, 10),
      minutes: Math.max(1, Math.ceil(Number("characters" in p ? p.characters ?? p.body.length : p.body.length) / 400)),
      category: p.category,
      path: v.path,
      title: v.title,
      lead: v.lead || chars.slice(0, 68).join("") + (chars.length > 68 ? "\u2026" : "")
    }), stories.length === 3 && reviews.length === 2))
      break;
  }
  stories.push(...reserve.slice(0, 3 - stories.length));
  let nowISO = (/* @__PURE__ */ new Date()).toISOString(), games = new Map(posts.filter((p) => "gameDate" in p).map((p) => [p.path, p])), data = { items: all.map((v) => {
    let p = games.get(v.path);
    if (!p || !("gameTime" in p)) return { ...v, state: "\u5F85\u7D50\u7B97", clock: "", rank: 1 / 0 };
    let state = p.edition48 ? status48(p) : gameState(p.result, p.gameDate, p.gameTime, nowISO), clock = p.gameTime?.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)?.[0].padStart(5, "0") ?? "", rank = state === "\u672A\u958B\u8CFD" ? Date.parse(p.gameDate + "T" + (clock || "23:59") + ":00+08:00") : 1 / 0;
    return { ...v, locked: !!p.edition48 && !p.note, lead: p.edition48 ? v.lead : publicLead(p.body, p.title, p.league, p.awayTeam, p.homeTeam) || matchLead(p.body, p.awayTeam, p.homeTeam), state, clock, rank };
  }).sort((a, b) => a.rank === b.rank ? 0 : a.rank - b.rank).filter((v, i) => i < 2 || v.state === "\u672A\u958B\u8CFD").map(({ rank, ...v }) => v), nowISO, stories, reviews }, html = renderToStaticMarkup(/* @__PURE__ */ jsxs8(Fragment5, { children: [
    /* @__PURE__ */ jsx8(Front, { ...data }),
    /* @__PURE__ */ jsx8("div", { "data-qm-reader": "", className: "qm-wrap", children: /* @__PURE__ */ jsx8(Method, { extraQuestions: homeQuestions }) })
  ] })), seed = JSON.stringify(data).replace(/</g, "\\u003c"), faq = renderToStaticMarkup(schema2({ "@type": "FAQPage", mainEntity: [...homeQuestions, ...copy.questions].map(([name, text2]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: text2 } })) }));
  return shell.replace('<script type="module"', '<script type="module" fetchpriority="low"').replace('<link rel="stylesheet" href="/qm11.css', () => '<link rel="preload" as="image" imagesrcset="/ball-sm-v06.webp 800w, /ball-v06.webp 941w" imagesizes="(min-width:768px) min(46vw, 610px), 90vw" fetchpriority="high"><link rel="stylesheet" href="/qm11.css').replace("</head>", () => faq + "</head>").replace('<div id="root"></div>', () => '<script id="qm-seed" type="application/json">' + seed + '</script><div id="root"><div data-prerendered-home>' + html + "</div></div>");
}
var base, brand, image, fmt, stamp2, kinds, kindOf, teamPath, init_articles2 = __esm({
  "server/articles.tsx"() {
    "use strict";
    init_opening54();
    init_lead53();
    init_Reader();
    init_media20();
    init_desk();
    init_ReadingBody();
    init_Knowledge();
    init_Reader();
    init_reader();
    init_articles();
    init_Search06();
    init_db();
    base = "https://qmaoball.com", brand = "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78", image = base + "/share.webp", fmt = new Intl.DateTimeFormat("zh-TW", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    stamp2 = (date) => ({ iso: date.toISOString(), label: fmt.format(date) });
    kinds = { all: "\u5168\u90E8", games: "\u8CFD\u4E8B\u5206\u6790", review: "\u8CFD\u5F8C\u6AA2\u8A0E", learn: "\u77E5\u8B58\u6559\u5B78" }, kindOf = (p) => p.path.startsWith("/articles/p-") ? "games" : p.category === "review" ? "review" : "learn";
    teamPath = (s) => "/articles/team/" + Buffer.from(s).toString("hex");
  }
});

// shared/const.ts
var COOKIE_NAME = "app_session_id";
var UNAUTHED_ERR_MSG = "Please login (10001)", NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

// server/count36.ts
import express from "express";

// server/traffic31.ts
import { importPKCS8, SignJWT } from "jose";
import { readFileSync } from "node:fs";
var slots = ["home_hero", "home_community", "header", "mobile_sticky", "article_end", "public_record", "footer", "home_latest"];
function day(time) {
  return new Date(time + 288e5).toISOString().slice(0, 10);
}
function dates(range, now2 = Date.now()) {
  if (typeof range == "object") return range;
  let shift = range === "yesterday" ? 1 : 0;
  return { startDate: day(now2 - 864e5 * { today: 0, yesterday: 1, week: 6, month: 29 }[range]), endDate: day(now2 - shift * 864e5) };
}
function requests(range, now2) {
  let match = (fieldName, value, matchType = "EXACT") => ({ filter: { fieldName, stringFilter: { value, matchType } } }), article = "/articles/(g|p)-[0-9]+";
  function report(d, m, event = "", path4 = "(/|/record|/search|/articles(/[a-zA-Z0-9_-]+)*)") {
    let metrics = m.split(" ").map((name) => ({ name }));
    return {
      dateRanges: [dates(range, now2)],
      dimensions: d ? d.split(" ").map((name) => ({ name })) : [],
      metrics,
      dimensionFilter: { andGroup: { expressions: [match("hostName", "qmaoball.com"), { notExpression: match("pageLocation", "qm_ga_test=", "CONTAINS") }, match("pagePath", path4, "FULL_REGEXP"), ...event ? [match("eventName", event, "FULL_REGEXP")] : []] } },
      orderBys: [{ metric: { metricName: metrics[0].name }, desc: !0 }],
      limit: "500"
    };
  }
  return [
    report("", "totalUsers screenPageViews newUsers userEngagementDuration activeUsers sessions engagedSessions engagementRate bounceRate"),
    report("", "totalUsers eventCount", "line_click"),
    report("newVsReturning", "totalUsers"),
    report("date", "totalUsers"),
    report("date", "eventCount", "line_click"),
    report("sessionDefaultChannelGroup", "sessions"),
    report("deviceCategory", "sessions"),
    report("pagePath", "screenPageViews", "page_view", article),
    report("pagePath", "eventCount", "line_click"),
    report("customEvent:line_slot eventName", "eventCount", "line_click|line_impression|line_cta_view"),
    report("deviceCategory", "totalUsers", "line_click"),
    report("sessionDefaultChannelGroup", "totalUsers", "line_click"),
    report("deviceCategory", "totalUsers"),
    report("sessionDefaultChannelGroup", "totalUsers"),
    report("sessionSourceMedium", "sessions totalUsers userEngagementDuration engagementRate"),
    report("sessionSourceMedium", "totalUsers", "line_click"),
    report("pagePath", "screenPageViews userEngagementDuration totalUsers", "", article),
    report("pagePath", "eventCount totalUsers", "line_click", article),
    report("customEvent:line_slot", "totalUsers", "line_click"),
    report("customEvent:line_slot deviceCategory eventName", "eventCount", "line_click|line_cta_view"),
    report("customEvent:line_slot sessionSourceMedium eventName", "eventCount", "line_click|line_cta_view"),
    report("customEvent:content_category", "screenPageViews userEngagementDuration", "", article),
    report("customEvent:content_category", "eventCount", "line_click", article)
  ];
}
function readReports(reports2) {
  if (reports2.length !== 14 && reports2.length !== 23 || reports2.some((r) => r.metadata?.timeZone !== "Asia/Taipei")) throw Error("zone");
  let limited = reports2.some((r) => (r.rowCount || 0) > 500 || r.metadata?.subjectToThresholding || r.metadata?.dataLossFromOtherRow || r.metadata?.samplingMetadatas?.length);
  function rows(i) {
    return (reports2[i]?.rows || []).map((row2) => {
      let keys = (row2.dimensionValues || []).map((d) => d.value), values = row2.metricValues.map((m) => Number(m.value));
      if (!values.every((n) => Number.isFinite(n) && n >= 0)) throw Error("metric");
      return { keys, values };
    });
  }
  function list(i) {
    return rows(i).map(({ keys, values }) => ({ label: keys[0], n: values[0] }));
  }
  let [users2, views2, fresh, seconds, active, sessions, engaged, engagement, bounce] = rows(0)[0]?.values || [];
  if (!users2) return null;
  let [people, clicks] = rows(1)[0]?.values || [], returning = list(2).find((x) => x.label === "returning")?.n, positions2 = slots.map((label) => {
    let value = (e) => rows(9).find((r) => r.keys[0] === label && r.keys[1] === e)?.values[0], shows = value("line_cta_view"), legacy = value("line_impression");
    return { label, shows: shows == null ? legacy : shows + (legacy ?? 0), clicks: value("line_click"), people: list(18).find((x) => x.label === label)?.n };
  });
  function segment(i) {
    return list(i).map((x) => ({ ...x, people: list(i + 5).find((y) => y.label === x.label)?.n, users: list(i + 7).find((y) => y.label === x.label)?.n }));
  }
  let channels = rows(14).map(({ keys: [label], values: [sessions2, users3, time, rate] }) => ({ label, sessions: sessions2, users: users3, avg: sessions2 ? time / sessions2 : void 0, rate, people: list(15).find((x) => x.label === label)?.n }));
  function stories(i) {
    return rows(i).map(({ keys: [label], values: [views3, time] }) => ({ label, views: views3, avg: views3 ? time / views3 : void 0, clicks: list(i + 1).find((x) => x.label === label)?.n }));
  }
  return {
    sessions,
    engaged,
    engagement,
    bounce,
    channels,
    stories: stories(16),
    categories: stories(21),
    byDevice: rows(19),
    bySource: rows(20),
    limited,
    users: users2,
    views: views2,
    fresh,
    returning,
    people,
    clicks,
    rate: people == null ? void 0 : people / users2 * 100,
    avg: active ? seconds / active : void 0,
    daily: list(3),
    lines: list(4),
    sources: segment(5),
    devices: segment(6),
    popular: list(7),
    pages: list(8),
    positions: positions2
  };
}
async function post(url, body, token) {
  let res = await fetch(url, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(8e3),
    body,
    headers: token ? { Authorization: "Bearer " + token, "Content-Type": "application/json" } : {}
  });
  if (!res.ok) throw Error(res.status === 400 ? "invalid" : "report");
  return res.json();
}
async function load(range, now2) {
  let { GA4_PROPERTY_ID: id2, GA4_CLIENT_EMAIL: email, GA4_PRIVATE_KEY: key2 } = process.env;
  if (process.env.RENDER && !key2)
    try {
      let secret = JSON.parse(readFileSync("/etc/secrets/qm-ga-reader.json", "utf8"));
      if (secret.type !== "service_account" || secret.project_id !== "qmaoball-analytics" || !secret.client_email.startsWith("qmaoball-reader@")) throw Error();
      id2 = "571142158", email = secret.client_email, key2 = secret.private_key;
    } catch (e) {
      return { state: e.code === "ENOENT" ? "missing" : "failed", data: null, updated: null };
    }
  if (!id2 || !email || !key2) return { state: "missing", data: null, updated: null };
  try {
    if (!/^\d+$/.test(id2)) throw Error("id");
    let aud = "https://oauth2.googleapis.com/token", assertion = await new SignJWT({ scope: "https://www.googleapis.com/auth/analytics.readonly" }).setProtectedHeader({ alg: "RS256" }).setIssuer(email).setAudience(aud).setIssuedAt().setExpirationTime("5m").sign(await importPKCS8(key2.replace(/\\n/g, `
`), "RS256")), token = await post(aud, new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }));
    if (!token.access_token) throw Error("oauth");
    let specs = requests(range, now2), reports2 = [], endpoint = "https://analyticsdata.googleapis.com/v1beta/properties/" + id2 + ":batchRunReports", core = specs.slice(0, 18).filter((_, i) => i !== 9);
    for (let i = 0; i < core.length; i += 5) {
      let result = await post(endpoint, JSON.stringify({ requests: core.slice(i, i + 5) }), token.access_token);
      reports2.push(...result.reports);
    }
    let state = "ok";
    try {
      let slotsReport = await post(endpoint, JSON.stringify({ requests: [specs[9]] }), token.access_token);
      reports2.splice(9, 0, slotsReport.reports[0]);
    } catch (error) {
      if (!(error instanceof Error) || error.message !== "invalid") throw error;
      state = "partial", reports2.splice(9, 0, { metadata: reports2[0]?.metadata, rows: [] });
    }
    for (let group of [specs.slice(18, 21), specs.slice(21)])
      try {
        reports2.push(...(await post(endpoint, JSON.stringify({ requests: group }), token.access_token)).reports);
      } catch (e) {
        if (!(e instanceof Error) || e.message !== "invalid") throw e;
        state = "partial";
        for (let _ of group) reports2.push({ metadata: reports2[0].metadata, rows: [] });
      }
    return { state, data: readReports(reports2), updated: Date.now() };
  } catch (error) {
    return { state: error instanceof Error && error.message === "zone" ? "zone" : "failed", data: null, updated: null };
  }
}
var cache = /* @__PURE__ */ new Map();
function dashboard(range) {
  let now2 = Date.now(), key2 = JSON.stringify(dates(range, now2));
  return cache.forEach((item, k) => {
    item.until <= now2 && cache.delete(k);
  }), cache.size >= 64 && !cache.has(key2) && cache.delete(cache.keys().next().value), cache.has(key2) || cache.set(key2, { until: now2 + 3e5, value: load(range, now2) }), cache.get(key2).value;
}

// server/count36.ts
import path from "node:path";

// server/countStore37.ts
import { createPool } from "mysql2/promise";
import { z } from "zod";
var slots2 = ["home_hero", "home_community", "header", "mobile_sticky", "article_end", "public_record", "footer", "home_latest"], page = z.enum(["home", "record", "detail", "list", "search", "knowledge"]), sources47 = ["direct", "unattributed", "unclassified", "referral", "internal", "search", "google_search", "google_paid", "google_organic", "meta_unspecified", ...["instagram", "facebook", "threads", "line", "tiktok", "youtube"].flatMap((p) => ["organic", "paid", "unspecified"].map((m) => p + "_" + m))], placements = ["none", "profile", "story", "ad", "post", "page"], accounts = ["none", "qmaosports", "qmaoballs", "qmaoball"], positions = ["none", ...slots2.slice(0, 7), "record_sticky", ...slots2.slice(7)], devices = ["mobile", "tablet", "desktop"], actions = ["entry", "view", "read10", "read30", "read60", "depth25", "depth50", "depth75", "depth90", "seconds", "engage", "line_click", "line_impression"], sample47 = z.object({
  name: z.enum(["view", "line_click", "line_impression", "read10", "read30", "read60", "depth25", "depth50", "depth75", "depth90", "seconds", "engage"]),
  page,
  slot: z.string(),
  source: z.string(),
  device: z.string(),
  article: z.string(),
  account: z.string(),
  placement: z.string(),
  seconds: z.number().int().min(1).max(60).optional()
}).strict().refine((v) => {
  let line = v.name.startsWith("line_");
  return sources47.includes(v.source) && devices.includes(v.device) && placements.includes(v.placement) && accounts.includes(v.account) && (v.page === "detail" ? /^[gp]-[1-9]\d{0,9}$/.test(v.article) : v.article === "") && (v.name === "seconds" ? !!v.seconds : v.seconds === void 0) && (!v.name.startsWith("depth") || v.page === "detail") && (line ? positions.slice(1).includes(v.slot) : v.name === "view" ? v.slot === "internal" || v.slot === v.source : v.slot === "none") && (v.slot !== "record_sticky" || v.page === "record");
});
function encode47(v, hour) {
  let action = v.name === "view" && v.slot !== "internal" ? "entry" : v.name;
  return {
    name: "v" + String(hour).padStart(2, "0") + action,
    page: v.article || v.page,
    slot: [sources47.indexOf(v.source), devices.indexOf(v.device), positions.indexOf(v.slot) + 1, accounts.indexOf(v.account), placements.indexOf(v.placement)].join("."),
    n: v.seconds || 1
  };
}
function decode47(r) {
  let [s, d, l, a, p] = r.slot.split(".").map(Number), hour = Number(r.name.slice(1, 3)), action = r.name.slice(3);
  if (!/^v([01]\d|2[0-3])/.test(r.name) || !actions.includes(action) || !/^\d+([.]\d+){4}$/.test(r.slot) || !sources47[s] || !devices[d] || !accounts[a] || !placements[p] || l > positions.length || !/^(home|record|list|knowledge|search|[gp]-[1-9]\d{0,9})$/.test(r.page)) return;
  let article = r.page.includes("-") ? r.page : "";
  return { hour, action, article, page: article ? "detail" : r.page, source: sources47[s], device: devices[d], position: positions[l - 1] || "none", account: accounts[a], placement: placements[p] };
}
var schema = z.union([
  z.object({ name: z.literal("excluded"), page, slot: z.enum(["internal_test", "automation", "suspicious", "robot", "duplicate", "burst"]) }).strict(),
  z.object({ name: z.literal("view"), page, slot: z.string().regex(/^(direct|search|referral|social|internal|unattributed|unclassified|google_search|google_paid|meta_unspecified|(?:instagram|facebook|threads|tiktok|youtube|line)_(?:paid|organic|unspecified))$/) }).strict(),
  z.object({ name: z.enum(["line_click", "line_impression"]), page, slot: z.enum(slots2) }).strict()
]), row = z.object({ day: z.string().date(), name: z.string(), page: z.string(), slot: z.string(), n: z.number().int().positive().safe() }).strict().refine(({ day: day2, n, ...event }) => schema.safeParse(event).success || !!decode47(event));
function options(raw) {
  let u = new URL(raw), database = u.pathname.slice(1), host = u.hostname, local = host === "127.0.0.1" && u.port === "33427" && /^lab_counts_[a-f0-9]{16}$/.test(database) && !process.env.RENDER;
  if (u.protocol !== "mysql:" || u.search || u.hash || !u.username || !local && (!host.endsWith(".tidbcloud.com") || u.port !== "4000" || !/^qm_counts(_[a-z0-9]+)?$/.test(database) || !u.password || u.username.endsWith(".root") || u.username === "root")) throw Error("Invalid counter configuration");
  return {
    host,
    port: Number(u.port),
    database,
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    ssl: local ? void 0 : { rejectUnauthorized: !0, verifyIdentity: !0 },
    connectionLimit: 3,
    queueLimit: 30,
    connectTimeout: 5e3,
    supportBigNumbers: !0
  };
}
var pool;
function remote() {
  if (process.env.QM_COUNT_URL) return pool ??= createPool(options(process.env.QM_COUNT_URL));
  if (process.env.RENDER) throw Error("Persistent counters required");
}
var selectCounts = "SELECT day,name,page,slot,n FROM totals";

// server/metrics47.ts
function metric(label) {
  return { label, title: "", date: "", entries: 0, views: 0, engage: 0, read10: 0, read30: 0, read60: 0, depth25: 0, depth50: 0, depth75: 0, depth90: 0, seconds: 0, line_click: 0, line_impression: 0 };
}
async function metrics47(rows, today) {
  let group = () => /* @__PURE__ */ new Map(), pages = group(), hours = group(), days = group(), sources = group(), devices2 = group(), stories = group(), positions2 = group(), breakdown = group(), campaigns = group(), all = metric("all"), current = metric("today"), prior = metric("yesterday"), hour = new Date(Date.now() + 288e5).getUTCHours(), yesterday = dates("yesterday").startDate, get = (g, k) => (g.has(k) || g.set(k, metric(k)), g.get(k)), previous = !1, raw = 0, covered = !1, legacy = 0, partial = !1, base2 = [];
  for (let row2 of rows) {
    let v = decode47(row2), n = Number(row2.n), old = today && row2.day === yesterday;
    if (!v) {
      old ? row2.name !== "excluded" && (partial = !0) : (base2.push(row2), raw += n, row2.name !== "excluded" && (legacy += n));
      continue;
    }
    let { action, page: page3, article, position, source: source2, device, placement, account } = v, add = (m) => {
      action === "entry" ? (m.entries += n, m.views += n) : action === "view" ? m.views += n : m[action] += n;
    };
    if (old) {
      v.hour < hour && (previous = !0, add(prior));
      continue;
    }
    covered = !0, raw += action === "seconds" ? 0 : n, today && v.hour < hour && add(current), add(all), add(get(pages, page3)), add(get(days, row2.day)), add(get(hours, row2.day + " " + String(v.hour).padStart(2, "0") + ":00")), add(get(sources, source2)), add(get(devices2, device)), (account !== "none" || placement !== "none") && add(get(campaigns, [account, source2, placement].join(" \xB7 "))), article && add(get(stories, article)), action.startsWith("line_") && (add(get(positions2, position)), add(get(breakdown, [position, source2, device, article || page3].join(" \xB7 ")))), ["entry", "view", "line_click", "line_impression"].includes(action) && base2.push({ day: row2.day, page: page3, n, name: action === "entry" ? "view" : action, slot: action === "entry" ? source2 : action === "view" ? "internal" : position === "record_sticky" ? "public_record" : position });
  }
  if (stories.size)
    try {
      let { articlesData: articlesData2 } = await Promise.resolve().then(() => (init_db(), db_exports)), { build: build2 } = await Promise.resolve().then(() => (init_articles2(), articles_exports));
      for (let p of build2(await articlesData2("/articles"))) {
        let m = stories.get(p.path.slice(10));
        m && (m.title = p.title, m.date = (/* @__PURE__ */ new Date(+p.date + 288e5)).toISOString().slice(0, 10));
      }
    } catch {
    }
  let list = (g) => Array.from(g.values()).sort((a, b) => b.views - a.views || b.line_click - a.line_click);
  return { base: base2, ops: { all, raw, covered, legacy, comparison: today && previous && !partial && !legacy && hour ? { prior, current, hour } : null, pages: list(pages), days: list(days), hours: list(hours).sort((a, b) => b.label.localeCompare(a.label)), sources: list(sources), devices: list(devices2), stories: list(stories), positions: list(positions2), breakdown: list(breakdown), campaigns: list(campaigns) } };
}

// server/count36.ts
var db;
async function storage() {
  let file = process.env.QM_COUNT_FILE;
  if (!file || !path.isAbsolute(file) || path.resolve(file).startsWith(path.resolve(process.cwd()) + path.sep)) throw Error("private storage required");
  let { DatabaseSync } = process.getBuiltinModule("node:sqlite");
  if (!db) {
    let conn = new DatabaseSync(file);
    conn.exec("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; CREATE TABLE IF NOT EXISTS totals(day TEXT, name TEXT, page TEXT, slot TEXT, n INTEGER, PRIMARY KEY(day,name,page,slot)) WITHOUT ROWID"), db = conn;
  }
  return db;
}
function counter(app2) {
  let second = 0, count = 0, recent = /* @__PURE__ */ new Map();
  app2.post("/api/count", (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    let now2 = Math.floor(Date.now() / 1e3);
    second !== now2 && (second = now2, count = 0);
    let origin2 = req.get("origin");
    if (req.originalUrl !== "/api/count" || req.get("cookie") || req.get("authorization") || req.get("sec-gpc") === "1" || req.get("dnt") === "1" || process.env.PUBLIC_READS_PAUSED === "1" || req.get("sec-fetch-site") !== "same-origin" || origin2 !== "https://qmaoball.com" && origin2 !== "http://127.0.0.1:" + process.env.PORT || !req.is("application/json") || !req.get("user-agent")) return res.status(204).end();
    if (++count > 100) {
      if (count === 101) try {
        remote()?.execute("INSERT INTO totals VALUES (?,'excluded','home','burst',1) ON DUPLICATE KEY UPDATE n=n+1", [dates("today").startDate]).catch(() => {
        });
      } catch {
      }
      return res.status(429).end();
    }
    express.json({ limit: 256, inflate: !1 })(req, res, (err) => err ? res.status(400).end() : next());
  }, async (req, res) => {
    let sample = sample47.safeParse(req.body), result = sample.success ? sample : schema.safeParse(req.body);
    if (!result.success) return res.status(400).end();
    let { name, page: page3, slot } = result.data, ua = req.get("user-agent"), eid = req.get("x-qm-event");
    if (eid && !/^[a-f0-9-]{36}$/.test(eid)) return res.status(400).end();
    if (eid) {
      if (Date.now() - (recent.get(eid) || 0) < 6e4) {
        if (!sample.success) return res.status(204).end();
        name = "excluded", slot = "duplicate";
      } else
        recent.set(eid, Date.now());
      for (; recent.size; ) {
        let k = recent.keys().next().value;
        if (Date.now() - recent.get(k) < 6e4 && recent.size < 6e3) break;
        recent.delete(k);
      }
    }
    if (/bot|crawl|spider|preview|slurp|headless|facebookexternalhit|meta-external|lighthouse|playwright|puppeteer|uptimerobot|codex|chatgpt|monitoring|pingdom|telegrambot|line-poker/i.test(ua) || /prefetch|prerender/i.test(req.get("sec-purpose") || req.get("purpose") || "")) {
      if (!eid) return res.status(204).end();
      name = "excluded", slot = sample.success || result.data.name === "excluded" ? /bot|crawl|spider|slurp|facebookexternalhit|meta-external|line-poker/i.test(ua) ? "robot" : /headless|lighthouse|playwright|puppeteer|codex|chatgpt/i.test(ua) ? "automation" : "suspicious" : "suspicious";
    }
    if (process.env.RENDER && (!eid || req.get("origin") !== "https://qmaoball.com")) return res.status(204).end();
    if (name !== "view" && name !== "excluded" && (slot.startsWith("home_") && page3 !== "home" || slot === "article_end" && page3 !== "detail" || slot === "public_record" && page3 !== "record")) return res.status(400).end();
    try {
      let amount = 1;
      if (sample.success && name !== "excluded") {
        let packed = encode47(sample.data, new Date(Date.now() + 288e5).getUTCHours());
        name = packed.name, page3 = packed.page, slot = packed.slot, amount = packed.n;
      }
      let sql2 = remote();
      sql2 ? await sql2.execute("INSERT INTO totals(day,name,page,slot,n) VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE n=n+VALUES(n)", [dates("today").startDate, name, page3, slot, amount]) : (await storage()).prepare("INSERT INTO totals VALUES (?,?,?,?,?) ON CONFLICT(day,name,page,slot) DO UPDATE SET n=n+excluded.n").run(dates("today").startDate, name, page3, slot, amount), res.status(204).end();
    } catch {
      eid && slot !== "duplicate" && recent.delete(eid), res.status(503).end();
    }
  }), app2.use((req, res, next) => {
    if (req.headers.cookie?.split(";").some((c) => c.trim().startsWith(COOKIE_NAME + "="))) {
      let send = res.send.bind(res);
      res.send = (body) => send(typeof body == "string" && body.startsWith("<") ? body.replace(/<script\b(?=[^>]*src="\/connect31\.js)/g, "<script data-internal") : body);
    }
    next();
  });
}
async function summary(range) {
  try {
    let sql2 = remote(), { startDate, endDate } = dates(range), query = selectCounts + " WHERE day BETWEEN ? AND ? ORDER BY day", from = range === "today" ? dates("yesterday").startDate : startDate, raw = sql2 ? (await sql2.execute(query, [from, endDate]))[0] : (await storage()).prepare(query).all(from, endDate), { base: rows, ops } = await metrics47(raw, range === "today"), rank = (event, by, entries = !1) => {
      let map = /* @__PURE__ */ new Map();
      for (let r of rows) if (r.name === event && (!entries || r.slot !== "internal")) {
        let k = by === "day" ? r.day.replaceAll("-", "") : r[by];
        map.set(k, (map.get(k) || 0) + r.n);
      }
      return Array.from(map, ([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n);
    }, quality = rank("excluded", "slot"), sources = rank("view", "slot", !0), daily = rank("view", "day", !0), lines = rank("line_click", "day"), total = (a) => a.reduce((sum, r) => sum + r.n, 0);
    return { updated: Date.now(), ops, quality, data: rows.some((r) => r.name !== "excluded") ? { daily, lines, sources, entries: total(sources), views: total(rank("view", "day")), clicks: total(lines), pages: rank("line_click", "page"), positions: slots2.map((label) => ({ label, shows: rank("line_impression", "slot").find((r) => r.label === label)?.n || 0, clicks: rank("line_click", "slot").find((r) => r.label === label)?.n || 0 })) } : null };
  } catch {
    return { updated: null, data: null, quality: [] };
  }
}

// server/_core/static.ts
init_articles2();
init_db();
import express2 from "express";
import fs from "node:fs";
import path2 from "node:path";

// scripts/prerender-record.tsx
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToStaticMarkup as renderToStaticMarkup2 } from "react-dom/server";

// client/src/components/PublicRecordContent.tsx
init_find06();
init_Reader();
init_publicRecord();
import React4 from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Fragment as Fragment6, jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
function ResultBadge({ result }) {
  let display = RECORD_RESULTS[result];
  return /* @__PURE__ */ jsx9("span", { "data-record-result": result, className: `inline-flex shrink-0 items-center whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-semibold ${display.className}`, children: display.label });
}
function LineLink({ sticky = !1 }) {
  return /* @__PURE__ */ jsxs9(
    "a",
    {
      "data-record-line": sticky ? "sticky" : "footer",
      href: RECORD_LINE_URL,
      "data-line-slot": "public_record",
      target: "_blank",
      rel: "noopener noreferrer",
      className: `flex items-center justify-center gap-2 rounded-xl bg-[#06c755] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#05b34c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06c755] ${sticky ? "h-[min(52px,8svh)] w-full" : "min-h-14 w-full md:w-[400px]"}`,
      children: [
        /* @__PURE__ */ jsx9(MessageCircle, { className: "h-5 w-5 shrink-0", "aria-hidden": "true" }),
        "\u52A0\u53D4 LINE\uFF0C\u67E5\u770B\u4ECA\u65E5\u516C\u63A8"
      ]
    }
  );
}
function PublicRecordContent({ records, isLoading = !1, error = !1 }) {
  let blank = { sport: "", start: "", end: "", withStory: !1, q: "", state: "" };
  function restore() {
    if (typeof window > "u") return blank;
    let p = new URLSearchParams(location.search), read = (k) => p.get(k)?.slice(0, 100) ?? "";
    return { sport: read("sport"), start: read("start"), end: read("end"), withStory: read("withStory") === "1", q: read("q"), state: read("state") };
  }
  let [filters, set] = React4.useState(restore);
  React4.useEffect(() => {
    let back = () => set(restore());
    return addEventListener("popstate", back), () => removeEventListener("popstate", back);
  }, []);
  function change(next) {
    let p = new URLSearchParams(location.search);
    for (let [k, v] of Object.entries(next)) v ? p.set(k, v === !0 ? "1" : String(v)) : p.delete(k);
    history.replaceState(history.state, "", location.pathname + (p.size ? "?" + p : "") + location.hash), set(next);
  }
  let { sport, start, end, withStory, q, state } = filters, invalid = start && end && start > end, picks = invalid ? [] : sortPublicRecords(records).filter((r) => (!state || r.result === state) && (q.includes(" @ ") ? q === r.awayTeam + " @ " + r.homeTeam : includesQuery(q, r.awayTeam + " @ " + r.homeTeam)) && (!sport || sport === r.league) && (!start || start <= r.gameDate) && (!end || r.gameDate <= end) && (!withStory || r.hasArticle || r.analysis?.trim()));
  return /* @__PURE__ */ jsxs9("div", { "data-qm-safe": "", "data-public-record-page": !0, className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx9(Mast, {}),
    /* @__PURE__ */ jsxs9("main", { className: "mx-auto max-w-[960px] px-4 pb-8 md:px-6 md:pb-12 lg:px-0", children: [
      /* @__PURE__ */ jsxs9("header", { "data-record-header": !0, className: "py-9 text-center md:py-12 lg:py-14", children: [
        /* @__PURE__ */ jsx9("h1", { children: "\u516C\u958B\u6230\u7E3E" }),
        /* @__PURE__ */ jsx9("p", { className: "record-deck", children: RECORD_HEADLINE }),
        /* @__PURE__ */ jsx9("p", { className: "mt-4 text-xs text-muted-foreground/65", children: "\u65E5\u671F\u7686\u70BA\u53F0\u7063\u6642\u9593" }),
        error && /* @__PURE__ */ jsx9("p", { role: "status", className: "mx-auto mt-4 max-w-md text-sm text-muted-foreground", children: "\u76EE\u524D\u7121\u6CD5\u6838\u5C0D\u6700\u65B0\u7D00\u9304\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002" })
      ] }),
      /* @__PURE__ */ jsxs9("section", { "data-record-list": !0, "aria-label": "\u9010\u5834\u516C\u958B\u7D00\u9304", children: [
        /* @__PURE__ */ jsx9("div", { "data-qm-reader": "", "data-record-ready": typeof window > "u" ? void 0 : "true", children: /* @__PURE__ */ jsxs9("div", { className: "filters06", children: [
          /* @__PURE__ */ jsx9("div", { role: "group", "aria-label": "\u6230\u7E3E\u72C0\u614B", children: [["", "\u5168\u90E8"], ["pending", "\u672A\u7D50\u7B97"], ["win", "\u904E"], ["lose", "\u6C92\u904E"]].map(([k, n]) => /* @__PURE__ */ jsx9("button", { "aria-pressed": state === k, onClick: () => change({ ...filters, state: k }), children: n }, k)) }),
          /* @__PURE__ */ jsxs9("details", { children: [
            /* @__PURE__ */ jsxs9("summary", { children: [
              "\u9032\u968E\u7BE9\u9078 \xB7 ",
              invalid ? "\u8ACB\u78BA\u8A8D\u65E5\u671F" : picks.length + " \u7B46",
              " ",
              q || sport || start || end || withStory ? "\uFF08\u5DF2\u7BE9\u9078\uFF09" : ""
            ] }),
            /* @__PURE__ */ jsxs9("label", { children: [
              "\u5C0D\u6230 ",
              /* @__PURE__ */ jsx9("input", { type: "search", maxLength: 100, placeholder: "\u7403\u968A\u540D\u7A31\u6216\u7C21\u7A31", value: q, onChange: (e) => change({ ...filters, q: e.target.value }) })
            ] }),
            /* @__PURE__ */ jsx9(RecordFilters, { sports: Array.from(new Set(records.flatMap((r) => r.league ? [r.league] : []))), values: filters, onChange: change, onClear: () => change(blank), count: picks.length, error: invalid ? "\u8ACB\u78BA\u8A8D\u8D77\u65E5\u548C\u8FC4\u65E5\u3002" : "" })
          ] })
        ] }) }),
        error ? null : picks.length === 0 ? /* @__PURE__ */ jsx9("p", { role: "status", className: "rounded-xl border border-border/40 bg-card/50 px-5 py-10 text-center text-sm text-muted-foreground", children: isLoading ? "\u7D00\u9304\u8B80\u53D6\u4E2D\u2026" : records.length ? "\u6C92\u6709\u7B26\u5408\u689D\u4EF6\u7684\u7D00\u9304\u3002" : "\u76EE\u524D\u5C1A\u672A\u520A\u767B\u7D00\u9304\u3002" }) : /* @__PURE__ */ jsxs9(Fragment6, { children: [
          /* @__PURE__ */ jsx9("div", { "data-record-mobile": !0, className: "space-y-3 md:hidden", children: picks.map((pick) => /* @__PURE__ */ jsxs9("article", { "data-record-card": !0, "data-record-id": pick.id, className: "min-w-0 rounded-xl border border-border/40 bg-card/60 p-4", children: [
            /* @__PURE__ */ jsxs9("div", { className: "meta22", children: [
              /* @__PURE__ */ jsx9("time", { dateTime: pick.gameDate, children: formatPublicRecordDate(pick.gameDate) }),
              /* @__PURE__ */ jsx9("span", { children: pick.league }),
              /* @__PURE__ */ jsx9(ResultBadge, { result: pick.result })
            ] }),
            /* @__PURE__ */ jsxs9("h2", { children: [
              pick.awayTeam,
              " @ ",
              pick.homeTeam
            ] }),
            /* @__PURE__ */ jsxs9("div", { className: "direction22", children: [
              /* @__PURE__ */ jsx9("span", { children: pick.pickDirection || (pick.result === "pending" ? "\u66AB\u4E0D\u516C\u958B" : "\u6703\u54E1\u5C08\u5C6C") }),
              pick.hasArticle || pick.analysis?.trim() ? /* @__PURE__ */ jsx9("a", { href: `/articles/p-${pick.id}`, "aria-label": pick.awayTeam + " \u5C0D " + pick.homeTeam + " \u770B\u539F\u6587", children: "\u770B\u539F\u6587 \u2197" }) : /* @__PURE__ */ jsx9("small", { children: "\u50C5\u7D00\u9304" })
            ] })
          ] }, pick.id)) }),
          /* @__PURE__ */ jsx9("div", { "data-record-table-wrap": !0, role: "region", "aria-label": "\u516C\u958B\u7D00\u9304\u8868", tabIndex: 0, className: "overflow-x-auto hidden rounded-xl border border-border/40 bg-card/50 md:block", children: /* @__PURE__ */ jsxs9("table", { "data-record-table": !0, className: "w-full table-fixed border-separate border-spacing-0 text-left text-sm", children: [
            /* @__PURE__ */ jsx9("caption", { className: "sr-only", children: "\u9010\u5834\u516C\u958B\u7D00\u9304\uFF0C\u65E5\u671F\u7686\u70BA\u53F0\u7063\u6642\u9593\uFF0C\u6700\u65B0\u7D00\u9304\u5728\u4E0A\u3002" }),
            /* @__PURE__ */ jsxs9("colgroup", { children: [
              /* @__PURE__ */ jsx9("col", { className: "w-[120px] lg:w-[140px]" }),
              /* @__PURE__ */ jsx9("col", {}),
              /* @__PURE__ */ jsx9("col", { className: "w-[180px] lg:w-[250px]" }),
              /* @__PURE__ */ jsx9("col", { className: "w-[110px] lg:w-[120px]" })
            ] }),
            /* @__PURE__ */ jsx9("thead", { className: "text-xs text-muted-foreground", children: /* @__PURE__ */ jsxs9("tr", { children: [
              /* @__PURE__ */ jsx9("th", { scope: "col", className: "sticky top-0 z-10 rounded-tl-xl border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u65E5\u671F" }),
              /* @__PURE__ */ jsx9("th", { scope: "col", className: "sticky top-0 z-10 border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u5C0D\u6230" }),
              /* @__PURE__ */ jsx9("th", { scope: "col", className: "sticky top-0 z-10 border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u65B9\u5411" }),
              /* @__PURE__ */ jsx9("th", { scope: "col", className: "sticky top-0 z-10 rounded-tr-xl border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u7D50\u679C" })
            ] }) }),
            /* @__PURE__ */ jsx9("tbody", { children: picks.map((pick) => /* @__PURE__ */ jsxs9("tr", { "data-record-row": !0, "data-record-id": pick.id, className: "hover:bg-muted/35", children: [
              /* @__PURE__ */ jsxs9("td", { className: "border-b border-border/25 px-4 py-5 align-top font-display text-muted-foreground", children: [
                formatPublicRecordDate(pick.gameDate),
                /* @__PURE__ */ jsx9("small", { className: "block", children: pick.league })
              ] }),
              /* @__PURE__ */ jsx9("td", { className: "break-words border-b border-border/25 px-4 py-5 align-top font-medium leading-relaxed", children: pick.hasArticle || pick.analysis?.trim() ? /* @__PURE__ */ jsxs9("a", { className: "hover:underline", href: `/articles/p-${pick.id}`, children: [
                pick.awayTeam,
                " @ ",
                pick.homeTeam,
                /* @__PURE__ */ jsx9("small", { className: "block text-primary", children: "\u770B\u539F\u6587 \u2197" })
              ] }) : /* @__PURE__ */ jsxs9(Fragment6, { children: [
                pick.awayTeam,
                " @ ",
                pick.homeTeam,
                /* @__PURE__ */ jsx9("small", { className: "block text-muted-foreground", children: "\u50C5\u7D00\u9304" })
              ] }) }),
              /* @__PURE__ */ jsx9("td", { className: "break-words border-b border-border/25 px-4 py-5 align-top font-medium leading-relaxed text-primary", children: pick.pickDirection || (pick.result === "pending" ? "\u66AB\u4E0D\u516C\u958B" : "\u6703\u54E1\u5C08\u5C6C") }),
              /* @__PURE__ */ jsx9("td", { className: "border-b border-border/25 px-4 py-5 align-top", children: /* @__PURE__ */ jsx9(ResultBadge, { result: pick.result }) })
            ] }, pick.id)) })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs9("footer", { className: "flex flex-col items-center pt-10 md:pt-12", children: [
        /* @__PURE__ */ jsx9("p", { className: "mb-4", children: "\u60F3\u5C0D\u7167\u7576\u6642\u7684\u5224\u65B7\uFF1F\u9EDE\u300C\u770B\u539F\u6587\u300D\u8B80\u8CFD\u524D\u5206\u6790\u3002\u6709\u7591\u554F\u4E5F\u53EF\u4EE5\u52A0 LINE \u554F\u53D4\u3002\u7FA4\u7D44\u9650\u7B26\u5408\u8CC7\u683C\u7684\u5E73\u53F0\u6295\u6CE8\u6703\u54E1\u3002" }),
        /* @__PURE__ */ jsx9(LineLink, {}),
        /* @__PURE__ */ jsxs9("a", { href: "/", className: "mt-6 inline-flex items-center gap-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground", children: [
          "\u56DE\u9996\u9801",
          /* @__PURE__ */ jsx9(ArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })
        ] })
      ] })
    ] })
  ] });
}

// scripts/prerender-record.tsx
init_publicRecord();
import { jsx as jsx10 } from "react/jsx-runtime";
function renderRecordDocument(template, records) {
  let marker = '<div id="root"></div>';
  if (!template.includes(marker)) throw new Error("Missing empty root for /record SSG");
  let snapshot = records.map(({ id: id2, gameDate, league, homeTeam, awayTeam, pickDirection, result, analysis }) => ({ id: id2, gameDate, league, homeTeam, awayTeam, pickDirection, result, ...analysis?.trim() ? { hasArticle: !0 } : {} })), safeJson = JSON.stringify(snapshot).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029"), head = template.replace(/<title>[^<]*<\/title>/, () => `<title>${RECORD_TITLE}</title>`).replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${RECORD_DESCRIPTION}" />`).replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="https://qmaoball.com/record" />').replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="https://qmaoball.com/record" />').replace(/<meta property="og:title"[^>]*>/, () => `<meta property="og:title" content="${RECORD_TITLE}" />`).replace(/<meta property="og:description"[^>]*>/, () => `<meta property="og:description" content="${RECORD_DESCRIPTION}" />`).replace(/<meta name="twitter:title"[^>]*>/, () => `<meta name="twitter:title" content="${RECORD_TITLE}" />`).replace(/<meta name="twitter:description"[^>]*>/, () => `<meta name="twitter:description" content="${RECORD_DESCRIPTION}" />`).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, ""), body = renderToStaticMarkup2(/* @__PURE__ */ jsx10(PublicRecordContent, { records }));
  return head.replace(marker, () => `<script id="record-initial-data" type="application/json">${safeJson}</script><div id="root">${body}</div>`);
}
async function main() {
  let root2 = process.cwd(), template = await readFile(resolve(root2, "dist/spa-shell.html"), "utf8"), { getAllPublishedRecordPicks: getAllPublishedRecordPicks2, getDb: getDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  try {
    let records = await getAllPublishedRecordPicks2();
    await writeFile(resolve(root2, "dist/record.html"), renderRecordDocument(template, records), "utf8"), console.log(`[prerender] /record: all ${records.length} published recommendations from the existing database`);
  } finally {
    await (await getDb2())?.$client.end();
  }
}
process.argv[1] && /[\\/]prerender-record\.tsx$/.test(process.argv[1]) && main();

// server/_core/static.ts
function protect(app2) {
  counter(app2), app2.use((_req, res, next) => {
    res.set({ "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Content-Security-Policy": "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" }), next();
  }), app2.use((req, res, next) => {
    if (process.env.PUBLIC_READS_PAUSED === "1" && (/^\/(?:$|search(?:\/|$)|record(?:\/|$)|articles(?:\/|$)|sitemap\.xml$)/i.test(req.path) || /^\/api\/trpc\//i.test(req.path) && /picks\.(record|published|stats)/i.test(req.path))) {
      res.set({ "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow", "Retry-After": "300" }).status(503).end();
      return;
    }
    next();
  }), app2.use(["/admin", "/api"], (_req, res, next) => {
    res.set({
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "private, no-store"
    }), next();
  });
}
function serveStatic(app2, dist2 = path2.resolve(process.cwd(), "dist/public"), preview = !1) {
  let shell = fs.readFileSync(path2.join(dist2, "index.html"), "utf8");
  preview && (shell = shell.replace(/<script id="meta-[\s\S]*?<\/script>/g, "").replace(/<noscript>[\s\S]*?<\/noscript>/g, "")), app2.get(/^\/assets\/([\w.-]+\.(?:js|css))$/, (req, res, next) => {
    res.vary("Accept-Encoding");
    let name = req.params[0], file = path2.join(dist2, "assets", name + ".br");
    if (!req.acceptsEncodings("br") || !fs.existsSync(file)) return next();
    res.set({ "Content-Encoding": "br", "Cache-Control": "public, max-age=31536000, immutable" }), res.type(name.endsWith(".js") ? "application/javascript" : "text/css").sendFile(file);
  }), app2.get(["/v06.css", "/qm11.css", "/reading.css", "/read14.js"], (req, res, next) => {
    res.vary("Accept-Encoding");
    let file = path2.join(dist2, req.path + ".br");
    if (!req.acceptsEncodings("br") || !fs.existsSync(file)) return next();
    res.set({ "Content-Encoding": "br", "Cache-Control": "public, max-age=0, must-revalidate" }), res.type(req.path.endsWith(".css") ? "text/css" : "application/javascript").sendFile(file);
  }), app2.get("/api/measurement-config", (req, res) => {
    let blocked = req.headers.cookie?.split(";").some((c) => c.trim().startsWith(COOKIE_NAME + "=")) || /bot|crawl|spider|preview|slurp|headless/i.test(req.get("user-agent") || "");
    res.json({ ads: !blocked });
  }), registerArticles(app2), app2.get("/record/", (req, res, next) => req.path === "/record/" ? res.redirect(301, "/record") : next()), app2.get("/index.html", (_, res) => res.redirect(301, "/")), app2.get(
    ["/admin", "/admin/login"],
    (_, res) => res.send(
      shell.replace(/<script id="meta-[\s\S]*?<\/script>|<noscript>[\s\S]*?<\/noscript>|<script[^>]*data-website-id[^>]*>[\s\S]*?<\/script>/g, "").replace(
        /<link rel="canonical"[^>]*>|<meta (?:property="og:|name="twitter:)[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g,
        ""
      ).replace("index, follow", "noindex, nofollow")
    )
  ), app2.get(["/", "/record"], async (req, res) => {
    res.set("Cache-Control", "private, no-store, must-revalidate");
    try {
      res.send(
        (req.path === "/" ? await homeShell(shell) : renderRecordDocument(shell, await getAllPublishedRecordPicks())).replace("</head>", '<script defer src="/ads40.js"></script></head>')
      );
    } catch {
      req.path === "/" ? res.status(503).send(shell) : res.status(503).send("\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u7D00\u9304");
    }
  }), app2.use(
    express2.static(dist2, {
      index: !1,
      setHeaders(res, file) {
        file.includes(path2.sep + "assets" + path2.sep) ? res.setHeader("Cache-Control", "public, max-age=31536000, immutable") : (file.endsWith(".webp") || file.endsWith(".css")) && res.setHeader("Cache-Control", "public, max-age=86400");
      }
    })
  ), app2.use(
    (_req, res) => res.status(404).set("X-Robots-Tag", "noindex").send("\u627E\u4E0D\u5230\u9801\u9762")
  );
}

// handover/portable-server.ts
import "dotenv/config";
import express3 from "express";
import { createServer } from "node:http";
import path3 from "node:path";
import { existsSync } from "node:fs";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// server/audit59.ts
init_articles();
init_articles2();
init_solo60();
init_db();
import { createHash as createHash3 } from "node:crypto";
import { readFileSync as readFileSync2 } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { TRPCError as TRPCError3 } from "@trpc/server";
import { z as z3 } from "zod";
var target59 = z3.object({ id: z3.number().int().positive(), kind: z3.enum(["p", "g"]) }), origin = "https://qmaoball.com", reports = /* @__PURE__ */ new Map(), busy = !1, now = () => (/* @__PURE__ */ new Date()).toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: !1 });
async function source(t2) {
  let row2 = t2.kind === "p" ? await getPickById(t2.id) : (await listGuides()).find((g) => g.id === t2.id);
  if (!row2) throw new TRPCError3({ code: "NOT_FOUND" });
  return { row: row2, version: createHash3("sha256").update(JSON.stringify(row2)).digest("hex").slice(0, 20) };
}
async function audit59(t2, start = !1) {
  let path4 = "/articles/" + t2.kind + "-" + t2.id;
  if (!start && !reports.has(path4)) return null;
  let { row: row2, version } = await source(t2), old = reports.get(path4);
  if (!start) return old && { ...old, status: version === old.version ? old.status : "\u5DF2\u904E\u671F\uFF0C\u8ACB\u91CD\u65B0\u9A57\u6536" };
  if (busy) throw new TRPCError3({ code: "CONFLICT", message: "\u53E6\u4E00\u7B46\u9A57\u6536\u4E2D\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66" });
  reports.size >= 16 && !old && reports.delete(reports.keys().next().value);
  let report = { status: "\u57F7\u884C\u4E2D", version, time: now(), url: origin + path4, isolated: !1, checks: [], shots: [] };
  reports.set(path4, report), busy = !0;
  let work = { ...report, checks: [], shots: [] };
  return run(row2, path4, work).catch(() => {
    work.status = "\u57F7\u884C\u5931\u6557";
  }).finally(() => {
    busy = !1, reports.set(path4, { ...work, time: now() });
  }), report;
}
function fonts() {
  let dir = dirname(createRequire(import.meta.url).resolve("@fontsource/noto-sans-tc/400.css"));
  return readFileSync2(join(dir, "400.css"), "utf8").replace(/url\(\.\/files\/([\w.-]+\.woff2)\)[^;]+;/g, (_, f) => "url(data:font/woff2;base64," + readFileSync2(join(dir, "files", f)).toString("base64") + ") format('woff2');") + "body,body *{font-family:'Noto Sans TC',sans-serif!important}";
}
var norm = (s) => s.normalize("NFKC").replace(/[−﹣]/g, "-").replace(/[\s\u200b-\u200f]/g, "");
function leak59(value, market, dir) {
  let s = norm(value).replace(/\\u([\da-f]{4})/gi, (_, n2) => String.fromCharCode(parseInt(n2, 16))), token = norm(market).match(/[+-]?\d+(?:\.\d+)?/)?.[0];
  if (!token) return !1;
  if (/(?:受讓|讓分|大分|小分|盤口|賠率|水位)[:=為是]*[+-]?\d(?!\d*人)/.test(s)) return !0;
  let n = token.replace(/^[+-]/, "").replace(".", "\\.");
  return !!(dir && norm(dir).includes(token) && s.includes(norm(dir))) || new RegExp("(?:[+]|(?<![0-9])-|\u53D7\u8B93|\u8B93\u5206?|\u5927\u5C0F\u5206|\u5927\u5206|\u5C0F\u5206|\u76E4\u53E3[:\u70BA]?|\u63A8\u85A6[:\u70BA]?)" + n + "(?![.0-9])").test(s);
}
function safe61(s, closed, market, dir, solo) {
  if (!closed) return !0;
  let content = s.replace(/\/articles\/[pg]-\d+/g, "").replace(/\d{4}-\d\d-\d\dT[\d:.]+[+-]\d\d:\d\d/g, "").replace(/<[^>]*>/g, (t2) => Array.from(t2.matchAll(/(?:alt|title|content|aria-label|data-direction|data-market)="([^"]*)"/g), (m) => m[1]).join("\u3002") + "\u3002");
  return !leak59(s.replace(/\/articles\/[pg]-\d+(?=["'?#<\s]|$)/g, "/articles/").replace(/\\u([\da-f]{4})/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/\d{4}-\d\d-\d\dT[\d:.]+[+-]\d\d:\d\d/g, "").replace(/<[^>]*>/g, (t2) => t2.replace(/(?:class|style|id|src|href|width|height|viewBox|d)="[^"]*"/g, "")), market, dir) && !leak59(content, market, dir) && (!solo || !privateTerms60(content));
}
async function inspect61(raw, closed, safe, sections2) {
  if (closed && /(?:["']|&quot;)(?:market48|odds48|audit48|history57|preview48|risk48|direction57|pickDirection)(?:["']|&quot;)\s*:/.test(raw)) return !1;
  if (safe(raw)) return !0;
  let boundary = '</article><nav class="ed-back"', start = raw.indexOf(boundary);
  if (start < 0 || start !== raw.lastIndexOf(boundary)) return !1;
  let tail = raw.slice(start);
  for (let section2 of await sections2())
    section2 && tail.includes(section2) && raw.indexOf(section2) === raw.lastIndexOf(section2) && (tail = tail.replace(section2, "\u3002"));
  return safe(raw.slice(0, start) + tail);
}
async function run(row2, path4, r) {
  let browser, where = "\u555F\u52D5\u700F\u89BD\u5668", failed = !1, timeout = !1, timer = setTimeout(() => {
    timeout = !0, browser?.close().catch(() => {
    });
  }, 36e4), check = (label, ok) => {
    ok || (failed = !0), r.checks.push((ok ? "\u2713 " : "\u2717 ") + label);
  };
  try {
    let privateDraft = !row2.isPublished || row2.isTest || "isPublic" in row2 && !row2.isPublic, mod = (name) => import(name), { chromium } = await mod("playwright-core"), linux = process.platform === "linux", bin = linux ? (await mod("@sparticuz/chromium")).default : null;
    browser = await chromium.launch({ ...linux ? { executablePath: await bin.executablePath(), args: ["--disable-gpu", "--disable-dev-shm-usage", "--no-zygote", "--renderer-process-limit=2"] } : { channel: "chrome" }, env: { PATH: process.env.PATH, HOME: "/tmp", LANG: "C.UTF-8", ...linux ? { LD_LIBRARY_PATH: "/tmp/al2023/lib:/tmp", FONTCONFIG_PATH: "/etc/fonts" } : { SystemRoot: process.env.SystemRoot, TEMP: process.env.TEMP } }, timeout: 18e3 }), where = "\u6AA2\u67E5\u7368\u7ACB\u74B0\u5883";
    let ctx = await browser.newContext({ serviceWorkers: "block", viewport: { width: 900, height: 820 }, timezoneId: "Asia/Taipei" }), state = await ctx.storageState();
    if (state.cookies.length || state.origins.length) throw Error();
    let p = await ctx.newPage();
    p.setDefaultTimeout(12e3);
    let assets = /* @__PURE__ */ new Map();
    await ctx.route("**/*", async (route) => {
      let req = route.request(), u = new URL(req.url());
      if (u.origin !== origin || req.method() !== "GET" || !(["/", "/articles", "/record", "/sitemap.xml", path4, "/api/trpc/picks.record", "/api/trpc/picks.published"].includes(u.pathname) || /^\/articles\/(?:p-\d+|[a-z]+)$/.test(u.pathname) || /^\/(assets\/)?[\w.-]+\.(?:js|css|png|webp|ico|woff2)$/.test(u.pathname))) return route.abort();
      if (linux && /\.(?:js|css|png|webp|ico|woff2)$/.test(u.pathname)) {
        let hit = assets.get(u.href);
        if (hit) return route.fulfill(hit);
        let res = await route.fetch({ maxRedirects: 0, timeout: 15e3 });
        if (!res.ok()) return route.abort();
        let headers = res.headers(), entry = { status: res.status(), contentType: headers["content-type"], body: await res.body() };
        return assets.size < 32 && !headers["set-cookie"] && assets.set(u.href, entry), route.fulfill(entry);
      }
      return route.continue();
    }), await p.addInitScript(() => {
      window.__clean59 = !document.cookie && !localStorage.length && !sessionStorage.length;
    });
    let pick = "pickDirection" in row2 ? row2 : null, done = !!pick && pick.result !== "pending" && (!pick.edition48 || pick.phase48 === "final" && pick.final48 && +new Date(pick.final48) <= Date.now() && pick.score48?.trim()), closed = !!pick?.edition48 && (!done || pick.edition48 === "member"), dir = pick?.pickDirection || "", market = pick?.market48 || "", expected = closed ? pick?.edition48 === "daily" && (pick.format57 === "short" || pick.format57 === "solo") && pick.direction57 || "" : dir, safe = (s) => safe61(s, closed, market, dir, pick?.format57 === "solo"), css = linux ? fonts() : "", open = async (url) => {
      where = url + " \u8F09\u5165";
      let res = await p.goto(origin + url, { waitUntil: "load", timeout: 18e3 });
      if (timeout || !res?.ok() || p.url() !== origin + url || !await p.evaluate(() => window.__clean59 && document.readyState === "complete")) throw Error();
      return r.isolated = !0, await p.evaluate(async () => {
        await document.fonts.ready;
      }), await res.text();
    }, shot = async (el) => {
      css && !await p.locator("style[data-audit-font]").count() && (await (await p.addStyleTag({ content: css })).evaluate((el2) => el2.setAttribute("data-audit-font", "1")), await p.evaluate(async () => {
        await document.fonts.ready;
      })), await el.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })), await p.evaluate(async () => {
        await document.fonts.ready;
      }), r.shots.push("data:image/jpeg;base64," + (await p.screenshot({ type: "jpeg", quality: 75 })).toString("base64"));
    }, select = (arr) => {
      let found = arr.filter((v) => v.id === row2.id);
      if (found.length !== 1) throw Error();
      return found[0];
    }, recordDir = pick?.format57 && !closed && market && !dir.includes(market) ? dir + " " + market : expected, result = done ? pick.result : "pending", valid = (v, record) => Object.keys(v).every((k) => ["id", "gameDate", "gameTime", "league", "homeTeam", "awayTeam", "pickType", "pickDirection", "analysis", "confidence", "result", "hasArticle"].includes(k)) && v.pickDirection === (record ? recordDir : expected) && v.result === result && safe(JSON.stringify(v)) && !Object.keys(v).some((k) => /^(audit48|history57|risk48|preview48|odds48|market48|final48|body57|direction57|headline57)$/.test(k)) && (!closed || !v.pickType && !v.confidence);
    if (privateDraft) {
      where = "\u672A\u516C\u958B\u7A3F\u9694\u96E2", await open("/");
      let absent = await p.evaluate(async ({ target, id: id2, isPick }) => {
        if ((await fetch(target)).status !== 404) return !1;
        for (let u of ["/", "/articles", "/sitemap.xml", ...isPick ? ["/record", "/api/trpc/picks.record", "/api/trpc/picks.published"] : []]) {
          let res = await fetch(u);
          if (!res.ok) throw Error();
          let text2 = await res.text();
          if (text2.includes(target) || isPick && text2.includes('data-record-id="' + id2 + '"') || u.startsWith("/api/") && JSON.parse(text2).result.data.json.some((item) => item.id === id2)) return !1;
        }
        return !0;
      }, { target: path4, id: row2.id, isPick: !!pick });
      if (check("\u8349\u7A3F\u7DB2\u5740 404\u3001\u9996\u9801\u3001\u6587\u7AE0\u4E2D\u5FC3\u3001\u7DB2\u7AD9\u5730\u5716\u8207\u516C\u958B\u6E05\u55AE\u9694\u96E2", absent), await shot(p.locator("body")), timeout) throw Error();
      r.status = failed ? "\u672A\u901A\u904E" : "\u901A\u904E";
      return;
    }
    if (pick) {
      let raw2 = await open("/record");
      where = "\u6230\u7E3E\u5B9A\u4F4D\u6216\u521D\u59CB\u5316\u8CC7\u6599";
      let sel = '[data-record-id="' + row2.id + '"]', tr = p.locator("tr" + sel);
      await tr.waitFor({ state: "visible" }), await shot(tr);
      let initial = select(JSON.parse(await p.locator("#record-initial-data").textContent()));
      check("\u6230\u7E3E\u521D\u59CB\u5316\u8CC7\u6599", valid(initial, !0));
      let label = recordDir || (result === "pending" ? "\u66AB\u4E0D\u516C\u958B" : "\u6703\u54E1\u5C08\u5C6C"), rows = raw2.match(/<(?:tr|article)\b[^>]*data-record-id="\d+"[^>]*>[\s\S]*?<\/(?:tr|article)>/g)?.filter((x) => x.includes('data-record-id="' + row2.id + '"'));
      if (!rows || rows.length !== 2) throw Error();
      check("\u6230\u7E3E\u539F\u59CB\u78BC\u8207\u624B\u6A5F\u5217", rows.every(safe) && await p.locator(sel + " .direction22 span").textContent() === label), check("\u6230\u7E3E\u65B9\u5411\uFF1A" + (closed ? label : "\u539F\u59CB\u65B9\u5411\u8207\u76E4\u53E3"), (await tr.locator("td").nth(2).innerText()).trim() === label && (!done || closed || !market || label.includes(market))), check("\u6230\u7E3E\u7D50\u7B97\u72C0\u614B", await tr.locator("[data-record-result]").getAttribute("data-record-result") === result && (!pick.edition48 || pick.result === result)), (pick.format57 === "short" || pick.format57 === "solo") && closed && pick.edition48 === "daily" && check(pick.format57 === "solo" ? "\u7368\u7ACB\u8CFD\u4E8B\u6587\u5B57\u65B9\u5411" : "\u77ED\u7247\u6587\u5B57\u65B9\u5411", ["\u5927\u5206", "\u5C0F\u5206", ...[pick.homeTeam, pick.awayTeam].flatMap((t2) => [t2 + "\u53D7\u8B93", t2 + "\u8B93\u5206"])].includes(expected));
      for (let k of ["record", "published"]) {
        where = "\u516C\u958B API " + k + " \u8B80\u53D6";
        let data = await p.evaluate(async (k2) => {
          let x = await fetch("/api/trpc/picks." + k2 + (k2 === "published" ? "?input=" + encodeURIComponent(JSON.stringify({ json: { limit: 50 } })) : ""));
          if (!x.ok) throw Error();
          return (await x.json()).result.data.json;
        }, k), item = select(data);
        check("\u516C\u958B API " + k, valid(item, k === "record") && (!pick.format57 || item.analysis === (k === "record" ? Array.from(pick.body57.trim()).slice(0, 256).join("") : pick.body57)));
      }
    }
    let raw = await open(path4);
    where = "\u6587\u7AE0\u6B63\u6587\u8207\u5206\u4EAB\u6458\u8981";
    let article = p.locator("article").first();
    await article.waitFor(), await shot(article.locator("h1"));
    let title = await article.locator("h1").innerText();
    if (!title || !await article.locator("p").count()) throw Error();
    check("\u6587\u7AE0\u6A19\u984C\u8207\u6B63\u6587", safe(title) && safe(await article.textContent())), check("\u6587\u7AE0\u539F\u59CB HTML \u8207\u96B1\u85CF\u6B04\u4F4D", await inspect61(raw, closed, safe, () => siblingSections61(path4)));
    let meta = await p.locator('meta[name="description"],meta[property="og:description"],meta[property="og:title"]').evaluateAll((els) => els.map((x) => x.content));
    if (!meta.length) throw Error();
    check("\u5206\u4EAB\u6458\u8981\u8207\u6A19\u984C", meta.every(safe));
    let json = await p.locator('script[type="application/ld+json"]').allTextContents();
    if (!json.length) throw Error();
    if (check("\u6587\u7AE0\u7D50\u69CB\u5316\u8CC7\u6599", json.every((s) => safe(JSON.stringify(JSON.parse(s))))), pick?.format57)
      if (done && !closed && check("\u5DF2\u6838\u5BE6\u7D42\u5834\u6BD4\u5206\u8207\u539F\u59CB\u7DDA", (await article.innerText()).includes(pick.score48) && (!market || (await article.innerText()).includes(market))), check("\u516C\u958B\u5B9A\u7A3F\u9010\u6BB5\u4E00\u81F4", title === pick.headline57 && JSON.stringify(await article.locator(".prose51 p").allTextContents()) === JSON.stringify(pick.body57?.split(/\r?\n/).filter((x) => x.trim()))), pick.format57 === "solo") {
        let card = article.locator('.invite31 [data-line-slot="article_end"]');
        check("\u7368\u7ACB\u8CFD\u4E8B\u516C\u958B\u65B9\u5411", await article.locator("aside strong").first().textContent() === recordDir), check("\u6B63\u6587\u5916 LINE \u5165\u53E3", await card.count() === 1 && await card.getAttribute("href") === "https://line.me/ti/p/GAcasRER3a"), await card.count() === 1 && await shot(card);
      } else {
        let card = article.locator(".video58");
        check("\u7368\u7ACB LINE \u5C0F\u5361", await card.count() === 1 && await card.locator("a").getAttribute("href") === "https://line.me/ti/p/GAcasRER3a" && await card.locator("a").innerText() === (pick.format57 === "long" ? "\u52A0\u53D4 LINE\uFF5C\u804A\u804A\u600E\u9EBC\u9032\u7FA4" : "\u52A0\u53D4 LINE\uFF5C\u4E86\u89E3\u7FA4\u5167\u5206\u4EAB\u8207\u5165\u7FA4\u65B9\u5F0F")), await card.count() === 1 && await shot(card);
      }
    let media2 = async (el) => el.evaluate((e) => Array.from(e.querySelectorAll("img,svg,canvas,picture")).every((i) => i instanceof HTMLImageElement && ["/avatar-192.webp", "/avatar-576.webp", "/LINE_Brand_icon.png"].includes(new URL(i.src).pathname)));
    if (closed && check("\u6587\u7AE0\u5716\u7247\u8207\u66FF\u4EE3\u6587\u5B57\uFF08\u975E\u56FA\u5B9A\u7D20\u6750\u9808\u4EBA\u5DE5\u67E5\u5716\uFF09", await media2(article) && safe(await article.evaluate((e) => e.outerHTML))), pick) {
      for (let u of ["/", "/articles", "/articles/" + section(pick.league)]) {
        let html = await open(u);
        where = u + " \u63A8\u85A6\u5361\u8207\u521D\u59CB\u5316\u8CC7\u6599";
        let links = p.locator('a[href="' + path4 + '"]'), rawCards = html.match(/<a\b[^>]*href="[^"]+"[^>]*>[\s\S]*?<\/a>/g)?.filter((s) => s.includes('href="' + path4 + '"')) || [], cards = await links.evaluateAll((els) => els.map((x) => (x.closest("article") || x).outerHTML));
        if (rawCards.length && !cards.length) throw Error();
        let seeds = await p.locator('script[type="application/json"],script[type="application/ld+json"]').allTextContents(), scoped = [], visit = (v) => {
          !v || typeof v != "object" || (v.id === row2.id || [v.path, v.url, v.item].some((x) => x === path4 || x === origin + path4) ? scoped.push(JSON.stringify(v)) : Object.values(v).forEach(visit));
        };
        if (seeds.forEach((s) => visit(JSON.parse(s))), check((u === "/" ? "\u9996\u9801" : u === "/articles" ? "\u6587\u7AE0\u4E2D\u5FC3" : "\u806F\u76DF\u5206\u985E") + "\u63A8\u85A6\u5361\u8207\u521D\u59CB\u5316\u8CC7\u6599" + (cards.length ? "" : "\uFF08\u672A\u5217\u65BC\u672C\u9801\uFF09"), rawCards.every(safe) && scoped.every(safe) && cards.every(safe)), closed) for (let i = 0; i < cards.length; i++) await media2(links.nth(i)) || check(u + " \u5361\u7247\u5716\u7247\u9700\u8981\u4EBA\u5DE5\u78BA\u8A8D", !1);
      }
      let map = await p.evaluate(async () => {
        let x = await fetch("/sitemap.xml");
        if (!x.ok) throw Error();
        return await x.text();
      });
      check("\u7DB2\u7AD9\u5730\u5716\u6587\u7AE0\u7DB2\u5740", map.includes(path4 + "</loc>"));
      let layout = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), expectedPaths = await upcoming65();
      for (let width of [1366, 360, 390, 430]) {
        await p.setViewportSize({ width, height: width === 1366 ? 900 : 844 }), where = width + "px \u6230\u7E3E", await open("/record");
        let rec = p.locator((width < 768 ? "article" : "tr") + '[data-record-id="' + row2.id + '"]');
        await rec.waitFor({ state: "visible" }), await shot(rec), check(width + "px \u6230\u7E3E", await layout() && safe(await rec.innerText()) && (await rec.innerText()).includes(recordDir || (done ? "\u6703\u54E1\u5C08\u5C6C" : "\u66AB\u4E0D\u516C\u958B"))), await open("/");
        let paths = JSON.parse(await p.locator("#qm-seed").textContent()).items.filter((v) => v.state === "\u672A\u958B\u8CFD").map((v) => v.path);
        check(width + "px \u8CFD\u524D\u6E05\u55AE " + paths.length + " \u5834", new Set(paths).size === paths.length && paths.length === expectedPaths.length && expectedPaths.every((x) => paths.includes(x)) && await layout());
        for (let link of paths) {
          if (where = width + "px \u9996\u9801 " + link, !/^\/articles\/p-\d+$/.test(link)) throw Error();
          let el = p.locator('.fixtures06>a[href="' + link + '"]');
          await el.waitFor({ state: "visible" }), await el.evaluate((e) => e.scrollIntoView({ behavior: "instant", block: "center" }));
          let visible2 = await el.evaluate((e) => {
            let b = e.getBoundingClientRect();
            return b.width > 0 && b.top >= 0 && b.bottom <= innerHeight && e.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
          });
          check(width + "px " + link + " \u53EF\u898B", visible2), link === paths[paths.length - 1] && await shot(el), await Promise.all([p.waitForURL(origin + link, { waitUntil: "load" }), el.click()]), await p.locator("article h1").first().waitFor(), await p.evaluate(async () => {
            await document.fonts.ready;
          }), check(width + "px " + link + " \u9EDE\u5165", await layout() && await p.locator('link[rel="canonical"]').getAttribute("href") === "https://qmaoball.com" + link && await p.evaluate(() => window.__clean59)), link !== paths[paths.length - 1] && await open("/");
        }
        p.url() !== origin + path4 && await open(path4);
        let body = p.locator("article").first();
        await shot(body.locator("h1"));
        let cta = body.locator('[data-line-slot="article_end"],.video58 a').first();
        check(width + "px \u6587\u7AE0\u8207\u76E4\u53E3\u9694\u96E2", await layout() && safe(await body.evaluate((e) => e.outerHTML)) && await body.locator("p").first().isVisible()), pick.format57 && (check(width + "px LINE", await cta.isVisible() && await cta.getAttribute("href") === "https://line.me/ti/p/GAcasRER3a"), await shot(cta));
      }
    }
    if (timeout) throw Error();
    r.status = failed ? "\u672A\u901A\u904E" : "\u901A\u904E";
  } catch (err) {
    r.status = "\u57F7\u884C\u5931\u6557", r.checks.push("\u2717 " + where + "\uFF1A" + (timeout || String(err).includes("Timeout") ? "\u903E\u6642" : String(err).match(/net::ERR_[A-Z_]+/)?.[0] || "\u672A\u5B8C\u6210\u6216\u8CC7\u6599\u7121\u6CD5\u6838\u5C0D"));
  } finally {
    clearTimeout(timer), await browser?.close().catch(() => {
    });
  }
}

// server/routers.ts
init_chart20();
init_media20();
init_articles();

// server/_core/cookies.ts
function isSecureRequest(req) {
  if (req.protocol === "https") return !0;
  let forwardedProto = req.headers["x-forwarded-proto"];
  return forwardedProto ? (Array.isArray(forwardedProto) ? forwardedProto : forwardedProto.split(",")).some((proto) => proto.trim().toLowerCase() === "https") : !1;
}
function getSessionCookieOptions(req) {
  return {
    httpOnly: !0,
    path: "/",
    sameSite: "lax",
    secure: isSecureRequest(req)
  };
}

// server/_core/systemRouter.ts
import { z as z4 } from "zod";

// server/_core/notification.ts
import { TRPCError as TRPCError4 } from "@trpc/server";

// server/_core/env.ts
var ENV = {
  appId: process.env.VITE_APP_ID ?? "qmaoball",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  adminUsername: process.env.ADMIN_USERNAME ?? "qmaoball",
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH ?? "",
  adminOpenId: process.env.ADMIN_OPEN_ID ?? "qmaoball-admin",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? ""
};

// server/_core/notification.ts
var TITLE_MAX_LENGTH = 1200, CONTENT_MAX_LENGTH = 2e4, trimValue = (value) => value.trim(), isNonEmptyString = (value) => typeof value == "string" && value.trim().length > 0, buildEndpointUrl = (baseUrl) => {
  let normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
}, validatePayload = (input) => {
  if (!isNonEmptyString(input.title))
    throw new TRPCError4({
      code: "BAD_REQUEST",
      message: "Notification title is required."
    });
  if (!isNonEmptyString(input.content))
    throw new TRPCError4({
      code: "BAD_REQUEST",
      message: "Notification content is required."
    });
  let title = trimValue(input.title), content = trimValue(input.content);
  if (title.length > TITLE_MAX_LENGTH)
    throw new TRPCError4({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`
    });
  if (content.length > CONTENT_MAX_LENGTH)
    throw new TRPCError4({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`
    });
  return { title, content };
};
async function notifyOwner(payload) {
  let { title, content } = validatePayload(payload);
  if (!ENV.forgeApiUrl)
    throw new TRPCError4({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured."
    });
  if (!ENV.forgeApiKey)
    throw new TRPCError4({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service API key is not configured."
    });
  let endpoint = buildEndpointUrl(ENV.forgeApiUrl);
  try {
    let response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1"
      },
      body: JSON.stringify({ title, content })
    });
    if (!response.ok) {
      let detail = await response.text().catch(() => "");
      return console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${detail ? `: ${detail}` : ""}`
      ), !1;
    }
    return !0;
  } catch (error) {
    return console.warn("[Notification] Error calling notification service:", error), !1;
  }
}

// server/_core/trpc.ts
import { initTRPC, TRPCError as TRPCError5 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
}), router = t.router, publicProcedure = t.procedure, requireUser = t.middleware(async (opts) => {
  let { ctx, next } = opts;
  if (!ctx.user)
    throw new TRPCError5({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  return next({
    ctx: {
      ...ctx,
      user: ctx.user
    }
  });
}), protectedProcedure = t.procedure.use(requireUser), adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    let { ctx, next } = opts;
    if (!ctx.user || ctx.user.role !== "admin")
      throw new TRPCError5({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    return next({
      ctx: {
        ...ctx,
        user: ctx.user
      }
    });
  })
);

// server/_core/systemRouter.ts
var systemRouter = router({
  health: publicProcedure.input(
    z4.object({
      timestamp: z4.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: !0
  })),
  notifyOwner: adminProcedure.input(
    z4.object({
      title: z4.string().min(1, "title is required"),
      content: z4.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => ({
    success: await notifyOwner(input)
  }))
});

// server/routers.ts
init_db();
import { z as z5 } from "zod";
var seoFields = {
  seoTitle: z5.string().trim().max(160).optional(),
  seoDescription: z5.string().trim().max(320).optional(),
  isTest: z5.boolean().optional()
}, access48 = {
  format57: z5.enum(["long", "short", "solo"]).optional(),
  headline57: z5.string().max(200).optional(),
  body57: z5.string().optional(),
  direction57: z5.string().max(200).optional(),
  title48: z5.string().max(200).optional(),
  edition48: z5.enum(["daily", "member"]).optional(),
  market48: z5.string().max(120).optional(),
  odds48: z5.string().max(80).optional(),
  risk48: z5.string().max(15e3).optional(),
  preview48: z5.string().optional()
}, pickInputSchema = z5.object({
  ...access48,
  ...seoFields,
  gameDate: z5.string().min(1),
  gameTime: z5.string().nullable().optional(),
  league: z5.enum([
    "NBA",
    "WNBA",
    "KBL",
    "CBA",
    "MLB",
    "NPB",
    "KBO",
    "Soccer",
    "WBC",
    "WorldCup2026",
    "Other"
  ]),
  homeTeam: z5.string().min(1),
  awayTeam: z5.string().min(1),
  pickType: z5.enum(["spread", "total", "moneyline"]).default("spread"),
  pickDirection: z5.string().default(""),
  analysis: z5.string().default(""),
  confidence: z5.number().min(1).max(10).default(5),
  isPublished: z5.boolean().default(!0),
  isPublic: z5.boolean().default(!1)
}), trafficPeriod = z5.union([z5.enum(["today", "yesterday", "week", "month"]), z5.object({ startDate: z5.string().date(), endDate: z5.string().date() }).strict().refine((v) => v.startDate <= v.endDate && v.endDate <= dates("today").endDate && Date.parse(v.endDate) - Date.parse(v.startDate) < 93 * 864e5)]), appRouter = router({
  system: systemRouter,
  counts: adminProcedure.input(trafficPeriod).query(({ input }) => summary(input)),
  traffic: adminProcedure.input(trafficPeriod).query(({ input }) => dashboard(input)),
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      let cookieOptions = getSessionCookieOptions(ctx.req);
      return ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 }), { success: !0 };
    })
  }),
  guides: router({
    list: adminProcedure.query(() => listGuides()),
    save: adminProcedure.input(
      z5.object({
        ...seoFields,
        id: z5.number().int().positive().optional(),
        revision: z5.string().length(64).optional(),
        title: z5.string().trim().min(1).max(200),
        category: z5.string().refine((c) => Object.hasOwn(columns, c)),
        body: z5.string().trim().min(1).max(65535).refine(validBody).refine(chartsOK),
        isTest: z5.boolean(),
        isPublished: z5.boolean()
      })
    ).mutation(({ input }) => saveGuide(input))
  }),
  halfReady65: adminProcedure.query(() => halfReady65()),
  auditStart: adminProcedure.input(target59).mutation(({ input }) => audit59(input, !0)),
  auditRead: adminProcedure.input(target59).query(({ input }) => audit59(input)),
  picks: router({
    /** 公開：取得已發布的推薦（訪客可見） */
    published: publicProcedure.input(
      z5.object({ limit: z5.number().min(1).max(50).default(10) }).optional()
    ).query(async ({ input }) => getPublishedPicks(input?.limit ?? 10)),
    /** 公開：三區塊共用 2026-10-01 起的已結算及已發布待結算來源，不分頁。 */
    record: publicProcedure.query(() => getAllPublishedRecordPicks()),
    /** 公開：取得戰績統計 */
    stats: publicProcedure.query(async () => getPickStats()),
    /** 管理員：取得所有推薦（含未發布） */
    all: adminProcedure.input(
      z5.object({ limit: z5.number().min(1).max(100).default(50) }).optional()
    ).query(async ({ input }) => getAllPicks(input?.limit ?? 50)),
    /** 管理員：取得單筆推薦 */
    byId: adminProcedure.input(z5.object({ id: z5.number() })).query(async ({ input }) => getPickById(input.id)),
    /** 管理員：新增推薦 */
    create: adminProcedure.input(pickInputSchema).mutation(async ({ input, ctx }) => (await createPick({
      ...input,
      createdBy: ctx.user.id
    }), { success: !0 })),
    /** 管理員：更新推薦 */
    update: adminProcedure.input(
      z5.object({
        id: z5.number(),
        data: z5.object({
          ...access48,
          phase48: z5.enum(["scheduled", "live", "postponed", "cancelled", "final"]).optional(),
          score48: z5.string().trim().min(1).max(100).optional(),
          ...seoFields,
          gameDate: z5.string().min(1).optional(),
          gameTime: z5.string().nullable().optional(),
          league: z5.enum([
            "NBA",
            "WNBA",
            "KBL",
            "CBA",
            "MLB",
            "NPB",
            "KBO",
            "Soccer",
            "WBC",
            "WorldCup2026",
            "Other"
          ]).optional(),
          homeTeam: z5.string().min(1).optional(),
          awayTeam: z5.string().min(1).optional(),
          pickType: z5.enum(["spread", "total", "moneyline"]).optional(),
          pickDirection: z5.string().min(1).optional(),
          analysis: z5.string().regex(/\S/).optional(),
          confidence: z5.number().min(1).max(10).optional(),
          isPublished: z5.boolean().optional(),
          isPublic: z5.boolean().optional(),
          result: z5.enum(["pending", "win", "lose", "push", "half_win", "half_lose"]).optional()
        })
      })
    ).mutation(async ({ input }) => {
      let updateData = {};
      for (let [key2, value] of Object.entries(input.data))
        value !== void 0 && (updateData[key2] = value);
      return await updatePick(input.id, updateData), { success: !0 };
    }),
    /** 管理員：刪除推薦 */
    delete: adminProcedure.input(z5.object({ id: z5.number() })).mutation(async ({ input }) => (await deletePick(input.id), { success: !0 })),
    /** 管理員：手動觸發結算（指定日期或預設昨天） */
    settle: adminProcedure.input(z5.object({ date: z5.string().optional() }).optional()).mutation(async ({ input }) => ({ success: !1, message: "\u81EA\u52D5\u7D50\u7B97\u672A\u555F\u7528\uFF0C\u4FDD\u7559\u5F85\u5B9A", results: [] }))
  }),
  videos: router({
    /** 公開：取得啟用中的精選影片 */
    active: publicProcedure.query(async () => getActiveVideos()),
    /** 管理員：取得所有影片 */
    all: adminProcedure.query(async () => getAllVideos()),
    /** 管理員：新增影片 */
    create: adminProcedure.input(
      z5.object({
        title: z5.string().min(1),
        description: z5.string().optional(),
        videoUrl: z5.string().url(),
        thumbnailUrl: z5.string().url().optional(),
        videoType: z5.enum(["ig_reel", "youtube", "other"]).default("ig_reel"),
        sortOrder: z5.number().default(0),
        isActive: z5.boolean().default(!0)
      })
    ).mutation(async ({ input }) => (await createVideo(input), { success: !0 })),
    /** 管理員：更新影片 */
    update: adminProcedure.input(
      z5.object({
        id: z5.number(),
        data: z5.object({
          title: z5.string().min(1).optional(),
          description: z5.string().optional(),
          videoUrl: z5.string().url().optional(),
          thumbnailUrl: z5.string().url().optional(),
          videoType: z5.enum(["ig_reel", "youtube", "other"]).optional(),
          sortOrder: z5.number().optional(),
          isActive: z5.boolean().optional()
        })
      })
    ).mutation(async ({ input }) => (await updateVideo(input.id, input.data), { success: !0 })),
    /** 管理員：刪除影片 */
    delete: adminProcedure.input(z5.object({ id: z5.number() })).mutation(async ({ input }) => (await deleteVideo(input.id), { success: !0 }))
  })
});

// shared/_core/errors.ts
var HttpError = class extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "HttpError";
  }
};
var ForbiddenError = (msg) => new HttpError(403, msg);

// server/_core/sdk.ts
init_db();
import { parse as parseCookieHeader } from "cookie";
import { SignJWT as SignJWT2, jwtVerify } from "jose";
import { createHmac } from "node:crypto";
var isNonEmptyString2 = (value) => typeof value == "string" && value.length > 0, SDKServer = class {
  parseCookies(cookieHeader) {
    return cookieHeader ? new Map(Object.entries(parseCookieHeader(cookieHeader))) : /* @__PURE__ */ new Map();
  }
  getSessionSecret() {
    if (ENV.cookieSecret.length < 32)
      throw new Error("JWT_SECRET must contain at least 32 characters");
    return createHmac("sha256", ENV.cookieSecret).update("qmaoball/seo/admin-session/v1").digest();
  }
  async createSessionToken(openId, options2 = {}) {
    return this.signSession(
      {
        openId,
        appId: ENV.appId,
        name: options2.name || "\u7BA1\u7406\u54E1"
      },
      options2
    );
  }
  async signSession(payload, options2 = {}) {
    let issuedAt = Date.now(), expiresInMs = options2.expiresInMs ?? 31536e6, expirationSeconds = Math.floor((issuedAt + expiresInMs) / 1e3);
    return new SignJWT2(payload).setAudience("qmaoball-seo").setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuedAt(Math.floor(issuedAt / 1e3)).setExpirationTime(expirationSeconds).sign(this.getSessionSecret());
  }
  async verifySession(cookieValue) {
    if (!cookieValue) return null;
    try {
      let { payload } = await jwtVerify(
        cookieValue,
        this.getSessionSecret(),
        {
          algorithms: ["HS256"],
          audience: "qmaoball-seo",
          requiredClaims: ["exp", "iat"]
        }
      ), { openId, appId, name } = payload;
      return !isNonEmptyString2(openId) || !isNonEmptyString2(appId) || !isNonEmptyString2(name) || appId !== ENV.appId || openId !== ENV.adminOpenId ? null : { openId, appId, name };
    } catch {
      return null;
    }
  }
  async authenticateRequest(req) {
    let cookies = this.parseCookies(req.headers.cookie), session = await this.verifySession(cookies.get(COOKIE_NAME));
    if (!session) throw ForbiddenError("Invalid session cookie");
    let user = await getUserByOpenId(session.openId);
    if (!user) throw ForbiddenError("User not found");
    return await upsertUser({
      openId: user.openId,
      lastSignedIn: /* @__PURE__ */ new Date()
    }), user;
  }
}, sdk = new SDKServer();

// server/_core/context.ts
async function createContext(opts) {
  let user = null;
  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch {
    user = null;
  }
  return {
    req: opts.req,
    res: opts.res,
    user
  };
}

// server/_core/adminAuth.ts
import { createHash as createHash4, timingSafeEqual as timingSafeEqual2 } from "node:crypto";
init_db();

// server/_core/password.ts
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
var KEY_LENGTH = 64, FORMAT = "scrypt";
function verifyPasswordHash(password, encodedHash) {
  let [format, saltText, hashText, extra] = encodedHash.split("$");
  if (format !== FORMAT || !saltText || !hashText || extra !== void 0)
    return !1;
  try {
    let salt = Buffer.from(saltText, "base64url"), expected = Buffer.from(hashText, "base64url");
    if (expected.length !== KEY_LENGTH) return !1;
    let actual = scryptSync(password, salt, expected.length);
    return timingSafeEqual(actual, expected);
  } catch {
    return !1;
  }
}

// server/_core/adminAuth.ts
var ADMIN_SESSION_MS = 1e3 * 60 * 60 * 24 * 30, ATTEMPT_WINDOW_MS = 1e3 * 60 * 15, MAX_ATTEMPTS = 5, attempts = /* @__PURE__ */ new Map();
function clientKey(req) {
  let forwarded = req.headers["x-forwarded-for"];
  return (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0])?.trim() || req.ip || "unknown";
}
function sameOrigin(req) {
  let origin2 = req.headers.origin;
  if (!origin2) return !0;
  try {
    let forwardedHost = req.headers["x-forwarded-host"], host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)?.split(",")[0]?.trim() || req.headers.host;
    return !!host && new URL(origin2).host === host;
  } catch {
    return !1;
  }
}
function safeEqualText(left, right) {
  let leftDigest = createHash4("sha256").update(left).digest(), rightDigest = createHash4("sha256").update(right).digest();
  return timingSafeEqual2(leftDigest, rightDigest);
}
function recordFailure(key2, now2) {
  let current = attempts.get(key2);
  if (!current || current.resetAt <= now2) {
    attempts.set(key2, { count: 1, resetAt: now2 + ATTEMPT_WINDOW_MS });
    return;
  }
  current.count += 1;
}
function registerAdminAuthRoutes(app2) {
  app2.post("/api/admin/login", async (req, res) => {
    if (!sameOrigin(req)) {
      res.status(403).json({ error: "Invalid request origin" });
      return;
    }
    let key2 = clientKey(req), now2 = Date.now(), attempt = attempts.get(key2);
    if (attempt && attempt.resetAt > now2 && attempt.count >= MAX_ATTEMPTS) {
      res.setHeader("Retry-After", Math.ceil((attempt.resetAt - now2) / 1e3)), res.status(429).json({ error: "Too many login attempts. Please try again later." });
      return;
    }
    let username = typeof req.body?.username == "string" ? req.body.username : "", password = typeof req.body?.password == "string" ? req.body.password : "";
    if (!(!!(ENV.adminUsername && ENV.adminPasswordHash && ENV.cookieSecret) && safeEqualText(username, ENV.adminUsername) && verifyPasswordHash(password, ENV.adminPasswordHash))) {
      recordFailure(key2, now2), res.status(401).json({ error: "\u5E33\u865F\u6216\u5BC6\u78BC\u932F\u8AA4" });
      return;
    }
    attempts.delete(key2);
    let signedInAt = /* @__PURE__ */ new Date();
    await upsertUser({
      openId: ENV.adminOpenId,
      name: "\u6372\u6BDB\u53D4\u7BA1\u7406\u54E1",
      email: null,
      loginMethod: "password",
      role: "admin",
      lastSignedIn: signedInAt
    });
    let sessionToken = await sdk.createSessionToken(ENV.adminOpenId, {
      name: "\u6372\u6BDB\u53D4\u7BA1\u7406\u54E1",
      expiresInMs: ADMIN_SESSION_MS
    }), cookieOptions = getSessionCookieOptions(req);
    res.cookie(COOKIE_NAME, sessionToken, {
      ...cookieOptions,
      maxAge: ADMIN_SESSION_MS
    }), res.json({ success: !0 });
  });
}

// handover/portable-server.ts
if (process.env.NODE_ENV !== "production")
  throw new Error("Portable production server requires NODE_ENV=production");
if (process.env.LOCAL_DEV_AUTH === "1")
  throw new Error("Local development login is forbidden in production");
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
if ((process.env.JWT_SECRET || "").length < 32)
  throw new Error("Use a fresh JWT_SECRET with at least 32 characters");
var root = process.cwd(), dist = path3.join(root, "dist/public");
if (!existsSync(path3.join(dist, "index.html")))
  throw new Error("Run build:portable first");
var { preparePublicReads: preparePublicReads2 } = await Promise.resolve().then(() => (init_db(), db_exports));
await preparePublicReads2();
var app = express3();
protect(app);
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express3.json({ limit: "50mb" }));
app.use(express3.urlencoded({ limit: "50mb", extended: !0 }));
app.get("/healthz", (_req, res) => res.json({ ok: !0 }));
registerAdminAuthRoutes(app);
app.use(
  "/api/trpc",
  createExpressMiddleware({ router: appRouter, createContext })
);
serveStatic(app, dist);
var port = Number(process.env.PORT || 3e3);
createServer(app).listen(
  port,
  "0.0.0.0",
  () => console.log(
    `Portable production server listening on port ${port}; administrator login and role checks active; automatic settlement excluded.`
  )
);
