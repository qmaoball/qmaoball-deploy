var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// drizzle/schema.ts
import {
  boolean,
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
      /** 簡短分析理由 */
      seoTitle: varchar("seoTitle", { length: 160 }),
      seoDescription: varchar("seoDescription", { length: 320 }),
      isTest: boolean("isTest").default(!1).notNull(),
      publishedAt: timestamp("publishedAt"),
      contentEditedAt: timestamp("contentEditedAt"),
      analysis: text("analysis").notNull(),
      /** 信心等級 1-10（10 顆星滿星） */
      confidence: int("confidence").notNull().default(5),
      /** 推薦結果：pending / win / lose / push */
      result: mysqlEnum("result", ["pending", "win", "lose", "push"]).default("pending").notNull(),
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
  listGuides: () => listGuides,
  preparePublicReads: () => preparePublicReads,
  saveGuide: () => saveGuide,
  updatePick: () => updatePick,
  updateVideo: () => updateVideo,
  upsertUser: () => upsertUser
});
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
import { createPool } from "mysql2";
async function getDb() {
  if (!_db && process.env.DATABASE_URL)
    try {
      let url = new URL(process.env.DATABASE_URL), pool = createPool({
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
      pool.on(
        "connection",
        (connection) => connection.query("SET time_zone = '+00:00'")
      ), _db = drizzle(pool);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error), _db = null;
    }
  return _db;
}
async function preparePublicReads() {
  let db = await getDb();
  if (!db) throw Error("Database unavailable");
  let pool = db.$client.promise(), held = [];
  try {
    for (let i = 0; i < 4; i++) {
      let c = await pool.getConnection();
      held.push(c), await c.query("SELECT isTest,contentEditedAt,publishedAt FROM daily_picks LIMIT 0"), await c.query("SELECT category,publishedAt FROM editorial_articles LIMIT 0"), await c.query("SELECT gate_id,revision FROM editorial_gate LIMIT 0");
    }
  } finally {
    for (let c of held) c.release();
  }
}
async function upsertUser(user) {
  if (!user.openId)
    throw new Error("User openId is required for upsert");
  let db = await getDb();
  if (!db) {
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
    textFields.forEach(assignNullable), user.lastSignedIn !== void 0 && (values.lastSignedIn = user.lastSignedIn, updateSet.lastSignedIn = user.lastSignedIn), user.role !== void 0 && (values.role = user.role, updateSet.role = user.role), values.lastSignedIn || (values.lastSignedIn = /* @__PURE__ */ new Date()), Object.keys(updateSet).length === 0 && (updateSet.lastSignedIn = /* @__PURE__ */ new Date()), await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet
    });
  } catch (error) {
    throw console.error("[Database] Failed to upsert user:", error), error;
  }
}
async function getUserByOpenId(openId) {
  let db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return;
  }
  let result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getPublishedPicks(limit = 10) {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let db = await getDb();
  return db ? db.select({
    id: dailyPicks.id,
    gameDate: dailyPicks.gameDate,
    gameTime: dailyPicks.gameTime,
    league: dailyPicks.league,
    homeTeam: dailyPicks.homeTeam,
    awayTeam: dailyPicks.awayTeam,
    pickType: dailyPicks.pickType,
    pickDirection: dailyPicks.pickDirection,
    analysis: dailyPicks.analysis,
    confidence: dailyPicks.confidence,
    result: dailyPicks.result
  }).from(dailyPicks).where(readable).orderBy(desc(dailyPicks.gameDate), desc(dailyPicks.createdAt), desc(dailyPicks.id)).limit(limit) : [];
}
async function getAllPublishedRecordPicks() {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let db = await getDb();
  if (!db) throw new Error("Database not available for public record");
  return db.select({
    id: dailyPicks.id,
    gameDate: dailyPicks.gameDate,
    homeTeam: dailyPicks.homeTeam,
    awayTeam: dailyPicks.awayTeam,
    pickDirection: dailyPicks.pickDirection,
    result: dailyPicks.result,
    league: dailyPicks.league,
    analysis: sql`LEFT(TRIM(${dailyPicks.analysis}), 256)`,
    confidence: dailyPicks.confidence,
    pickType: dailyPicks.pickType,
    gameTime: dailyPicks.gameTime
  }).from(dailyPicks).where(and(gte(dailyPicks.gameDate, "2026-10-01"), visible)).orderBy(
    desc(dailyPicks.gameDate),
    desc(dailyPicks.createdAt),
    desc(dailyPicks.id)
  );
}
async function getAllPicks(limit = 50) {
  let db = await getDb();
  return db ? db.select().from(dailyPicks).orderBy(desc(dailyPicks.gameDate), desc(dailyPicks.createdAt), desc(dailyPicks.id)).limit(limit) : [];
}
async function createPick(pick) {
  let db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(dailyPicks).values({
    ...pick,
    publishedAt: pick.isPublished && pick.isPublic && !pick.isTest ? /* @__PURE__ */ new Date() : null
  });
}
async function updatePick(id, data) {
  let db = await getDb();
  if (!db) throw new Error("Database not available");
  let firstPublic = sql`coalesce(${dailyPicks.publishedAt},case
 when ${data.isPublished ?? dailyPicks.isPublished} and ${data.isPublic ?? dailyPicks.isPublic} and not ${data.isTest ?? dailyPicks.isTest} then CURRENT_TIMESTAMP end)`, publicationChange = data.isPublished !== void 0 || data.isPublic !== void 0 || data.isTest !== void 0, current = await getPickById(id), substantive = ["analysis", "league", "homeTeam", "awayTeam", "pickDirection", "gameDate", "gameTime"].some((k) => data[k] !== void 0 && data[k] !== current?.[k]), wasPublic = current?.isPublic && current.isPublished && !current.isTest;
  await db.update(dailyPicks).set({
    publishedAt: publicationChange ? wasPublic ? sql`coalesce(${dailyPicks.publishedAt},${dailyPicks.createdAt})` : firstPublic : void 0,
    ...data,
    contentEditedAt: substantive ? sql`CURRENT_TIMESTAMP` : void 0
  }).where(eq(dailyPicks.id, id));
}
async function deletePick(id) {
  let db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(dailyPicks).where(eq(dailyPicks.id, id));
}
async function getPickById(id) {
  let db = await getDb();
  if (!db) return;
  let result = await db.select().from(dailyPicks).where(eq(dailyPicks.id, id)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getActiveVideos() {
  let db = await getDb();
  return db ? db.select().from(featuredVideos).where(eq(featuredVideos.isActive, !0)).orderBy(asc(featuredVideos.sortOrder), desc(featuredVideos.createdAt)) : [];
}
async function getAllVideos() {
  let db = await getDb();
  return db ? db.select().from(featuredVideos).orderBy(asc(featuredVideos.sortOrder), desc(featuredVideos.createdAt)) : [];
}
async function createVideo(video) {
  let db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(featuredVideos).values(video);
}
async function updateVideo(id, data) {
  let db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(featuredVideos).set(data).where(eq(featuredVideos.id, id));
}
async function deleteVideo(id) {
  let db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(featuredVideos).where(eq(featuredVideos.id, id));
}
async function getPickStats() {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let db = await getDb();
  if (!db)
    return {
      total: 0,
      wins: 0,
      losses: 0,
      pushes: 0,
      pending: 0,
      winRate: 0,
      byLeague: []
    };
  let snapshot = await db.select({
    id: dailyPicks.id,
    gameDate: dailyPicks.gameDate,
    league: dailyPicks.league,
    result: dailyPicks.result,
    homeTeam: dailyPicks.homeTeam,
    awayTeam: dailyPicks.awayTeam,
    pickDirection: dailyPicks.pickDirection,
    pickType: dailyPicks.pickType,
    confidence: dailyPicks.confidence
  }).from(dailyPicks).where(and(visible, gte(dailyPicks.gameDate, "2026-10-01"))).orderBy(desc(dailyPicks.gameDate), desc(dailyPicks.createdAt), desc(dailyPicks.id)), allSettled = snapshot.filter((p) => p.result !== "pending"), wins = allSettled.filter((p) => p.result === "win").length, losses = allSettled.filter((p) => p.result === "lose").length, pushes = allSettled.filter((p) => p.result === "push").length, total = allSettled.length, winRate = wins + losses > 0 ? Math.round(wins / (wins + losses) * 1e3) / 10 : 0, pendingRows = snapshot.filter((p) => p.result === "pending"), leagues = [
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
      return { league, total: lT, wins: lW, losses: lL, winRate: lR };
    }).filter((l) => l.total > 0);
    return {
      month,
      total: mTotal,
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
async function articlesData(path3 = "") {
  if (process.env.PUBLIC_READS_PAUSED === "1") throw Error("Public reads unavailable");
  let pickId = Number(/^\/articles\/p-(\d+)$/.exec(path3)?.[1] || 0), guideId = Number(/^\/articles\/g-(\d+)$/.exec(path3)?.[1] || 0), db = await getDb();
  if (!db) throw Error("Database unavailable");
  let [picks, posts] = await Promise.all([
    db.select({
      ...publicFields,
      analysis: sql`IF(${dailyPicks.id}=${pickId}, ${dailyPicks.analysis}, LEFT(TRIM(${dailyPicks.analysis}), 512))`
    }).from(dailyPicks).where(readable),
    db.select({
      ...getTableColumns(guides),
      body: sql`IF(${guides.id}=${guideId},${guides.body},LEFT(TRIM(${guides.body}),512))`
    }).from(guides).where(and(eq(guides.isPublished, !0), eq(guides.isTest, !1)))
  ]);
  return { picks, posts };
}
async function listGuides() {
  let db = await getDb();
  if (!db) throw Error("Database unavailable");
  return db.select().from(guides).orderBy(desc(guides.updatedAt));
}
async function saveGuide(input) {
  let db = await getDb();
  if (!db) throw Error("Database unavailable");
  let { id, ...data } = input, publish = data.isPublished && !data.isTest;
  if (id)
    await db.update(guides).set({
      ...data,
      publishedAt: publish ? sql`COALESCE(${guides.publishedAt}, CURRENT_TIMESTAMP)` : void 0
    }).where(eq(guides.id, id));
  else {
    let norm = (s) => s.normalize("NFKC").replace(/[\s\u200b\ufeff]/g, "").toLowerCase();
    if (!norm(data.title) || !norm(data.body)) throw Error("empty article");
    await db.transaction(async (tx) => {
      await tx.execute(sql`INSERT INTO editorial_gate(gate_id,revision) VALUES(1,1) ON DUPLICATE KEY UPDATE revision=revision+1`);
      let found = (await tx.select().from(guides).for("update")).filter((x) => norm(x.title) === norm(data.title) || norm(x.body) === norm(data.body));
      if (found.length) {
        let a = found[0];
        if (found.length === 1 && a.title === data.title && a.body === data.body && a.category === data.category && a.isTest === !!data.isTest && a.isPublished === !!data.isPublished && (a.seoTitle ?? "") === (data.seoTitle ?? "") && (a.seoDescription ?? "") === (data.seoDescription ?? "")) return;
        throw Error("duplicate article, compare existing draft");
      }
      await tx.insert(guides).values({ ...data, publishedAt: publish ? /* @__PURE__ */ new Date() : null });
    });
  }
  return { success: !0 };
}
var _db, visible, readable, publicFields, init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    _db = null;
    visible = and(
      eq(dailyPicks.isPublished, !0),
      eq(dailyPicks.isPublic, !0),
      eq(dailyPicks.isTest, !1),
      notBetween(dailyPicks.id, 402, 1289)
    ), readable = and(visible, sql`${dailyPicks.analysis} REGEXP '[^[:space:]]'`), publicFields = {
      id: dailyPicks.id,
      gameDate: dailyPicks.gameDate,
      gameTime: dailyPicks.gameTime,
      league: dailyPicks.league,
      homeTeam: dailyPicks.homeTeam,
      awayTeam: dailyPicks.awayTeam,
      pickType: dailyPicks.pickType,
      pickDirection: dailyPicks.pickDirection,
      analysis: dailyPicks.analysis,
      confidence: dailyPicks.confidence,
      result: dailyPicks.result,
      createdAt: dailyPicks.createdAt,
      contentEditedAt: dailyPicks.contentEditedAt,
      updatedAt: dailyPicks.updatedAt,
      publishedAt: dailyPicks.publishedAt,
      seoTitle: dailyPicks.seoTitle,
      seoDescription: dailyPicks.seoDescription,
      isPublic: dailyPicks.isPublic,
      isPublished: dailyPicks.isPublished,
      isTest: dailyPicks.isTest
    };
  }
});

// server/_core/static.ts
import express from "express";
import fs from "node:fs";
import path from "node:path";

// server/hero.ts
var ROOT_MARKER = '<div id="root"></div>', LINE_URL = "https://line.me/ti/p/GAcasRER3a", PROFILE_AVATAR = "/avatar-192.webp?v=35490c11f19e", HERO_BG = "/court.webp", lineIcon = '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.271.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"></path></svg>', prerenderedHome = `<div data-prerendered-home class="min-h-screen bg-background text-foreground overflow-x-hidden">
  <nav class="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
    <div class="container flex items-center justify-between h-14 sm:h-16">
      <button type="button" class="flex items-center gap-2">
        <img src="${PROFILE_AVATAR}" alt="\u6372\u6BDB\u53D4" class="w-8 h-8 rounded-full" />
        <span class="font-bold text-sm sm:text-base">\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78</span>
      </button>
      <div class="hidden md:flex items-center gap-6">
        <button type="button" class="text-sm transition-colors text-muted-foreground hover:text-foreground">\u7D50\u69CB\u5B78</button>
        <button type="button" class="text-sm transition-colors text-muted-foreground hover:text-foreground">\u516C\u958B\u5206\u6790</button>
        <button type="button" class="text-sm transition-colors text-muted-foreground hover:text-foreground">\u7D00\u9304</button>
        <button type="button" class="text-sm transition-colors text-muted-foreground hover:text-foreground">FAQ</button>
        <a href="${LINE_URL}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 bg-[#06c755] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#05b34c] transition-colors">${lineIcon.replace('class="w-5 h-5"', 'class="w-4 h-4"')}\u52A0\u5165 LINE \u63A5\u6536\u66F4\u65B0</a>
      </div>
      <button type="button" aria-label="\u958B\u555F\u5C0E\u89BD\u9078\u55AE" aria-expanded="false" aria-controls="mobile-navigation-panel" class="md:hidden relative z-[70] p-2">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>
    </div>
  </nav>
  <div class="relative pb-20 sm:pb-0">
    <section id="hero" class="relative min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] lg:min-h-[calc(100vh-4rem)] flex items-center pt-14 sm:pt-16">
      <div class="absolute inset-0">
        <picture><source media="(max-width: 767px)" srcset="/court-mobile.webp" /><img width="1920" height="1072" fetchpriority="high" src="${HERO_BG}" alt="\u7C43\u7403\u5834\u8207\u8CFD\u4E8B\u6578\u64DA\u5206\u6790\u80CC\u666F" class="w-full h-full object-cover opacity-30" /></picture>
        <div class="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
      </div>
      <div class="container relative z-10 py-6 md:py-10 lg:py-12">
        <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] gap-6 md:gap-8 lg:gap-16 items-center max-w-[640px] lg:max-w-none mx-auto">
          <div class="lg:hidden flex items-center gap-3 md:gap-4 md:justify-center mb-1">
            <div class="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-border/30 shadow-xl shrink-0">
              <img src="${PROFILE_AVATAR}" alt="\u6372\u6BDB\u53D4" class="w-full h-full object-cover" />
            </div>
            <p class="text-xs md:text-sm tracking-[0.2em] text-muted-foreground uppercase font-display">Sports Structure Analysis</p>
          </div>
          <div class="w-full max-w-none lg:max-w-[680px] text-left md:text-center lg:text-left mx-auto lg:mx-0">
            <p class="hidden lg:block text-sm tracking-[0.2em] text-muted-foreground mb-4 uppercase font-display">Sports Structure Analysis</p>
            <h1 class="text-[27px] md:text-[38px] lg:text-[48px] font-bold leading-[1.18] md:leading-[1.16] lg:leading-[1.12] mb-4 md:mb-5 tracking-[-0.025em] [text-wrap:pretty]">\u6BCF\u5929\u516C\u63A8\u4E00\u5834\uFF0C<span class="whitespace-nowrap">\u628A\u76E4\u53E3\u62C6\u5230\u4F60<span class="text-primary">\u770B\u5F97\u61C2</span>\u70BA\u6B62</span></h1>
            <p class="text-[15px] md:text-base lg:text-[17px] text-muted-foreground leading-[1.7] mb-5 md:mb-6 max-w-full md:max-w-[560px] lg:max-w-[620px] md:mx-auto lg:mx-0">\u4E0D\u662F\u4E1F\u4E00\u53E5\u65B9\u5411\u5C31\u7D50\u675F\u3002\u76E4\u53E3\u7D50\u69CB\u3001\u7BC0\u594F\u8B8A\u5316\u3001\u8F2A\u66FF\u5F71\u97FF\u3001\u5E02\u5834\u53CD\u61C9\uFF0C\u56DB\u500B\u9762\u5411\u62C6\u7D66\u4F60\u770B\u3002\u958B\u8CFD\u524D\u66F4\u65B0\uFF0C\u904E\u8207\u6C92\u904E\u90FD\u7559\u7D00\u9304\u3002</p>
            <div class="w-full">
              <a href="${LINE_URL}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 w-[calc(100%-0.5rem)] md:w-[400px] lg:w-[340px] max-w-full min-h-14 lg:min-h-[54px] mx-auto lg:mx-0 bg-[#06c755] text-white px-5 rounded-xl font-semibold text-base hover:bg-[#05b34c] transition-all active:scale-[0.97]">${lineIcon}\u52A0\u5165 LINE\uFF0C\u958B\u8CFD\u524D\u6536\u6700\u5F8C\u78BA\u8A8D</a>
              <div data-hero-line-instructions class="mt-3 max-w-full md:max-w-[560px] lg:max-w-[620px] md:mx-auto lg:mx-0 space-y-[5px] text-center lg:text-left">
                <p data-hero-line-benefit class="text-[13px] md:text-[14px] lg:text-[15px] tracking-[-0.01em] text-muted-foreground/70 lg:whitespace-nowrap">\u958B\u8CFD\u524D\u8CC7\u8A0A\u4E00\u66F4\u65B0\uFF0C\u9019\u5F35\u9084\u7B97\u4E0D\u7B97\u6578\uFF0C\u6211\u5728\u7FA4\u5167\u8DDF\u4F60\u8AAA\u3002</p>
                <p data-hero-line-howto class="text-[12px] md:text-[13px] lg:text-[14px] tracking-[-0.01em] text-muted-foreground/60">\u9EDE\u4E86\u6703\u6253\u958B LINE\uFF0C\u6309\u300C\u52A0\u5165\u597D\u53CB\u300D\u5C31\u5B8C\u6210\u3002</p>
              </div>
              <a href="/articles" class="inline-block text-[14px] lg:text-[15px] text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors mt-2">\u5148\u770B\u5E7E\u7BC7\u516C\u958B\u5206\u6790 \u2192</a>
            </div>
          </div>
          <div class="hidden lg:flex justify-end">
            <div class="w-72 h-80 rounded-2xl overflow-hidden border border-border/30 shadow-2xl">
              <img loading="lazy" src="/avatar-576.webp?v=35490c11f19e" alt="\u6372\u6BDB\u53D4" class="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
      <div class="hidden lg:block absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-5 h-5 text-muted-foreground/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7"></path></svg>
      </div>
    </section>
  </div>
</div>`;
function injectPrerenderedHome(template, belowFoldHtml = "") {
  if (!template.includes(ROOT_MARKER))
    throw new Error(`Cannot prerender homepage: missing ${ROOT_MARKER}`);
  let home = prerenderedHome.replace(
    `    </section>
  </div>`,
    () => `    </section>
${belowFoldHtml}
  </div>`
  );
  return template.replace(ROOT_MARKER, () => `<div id="root">${home}</div>`);
}

// server/articles.tsx
import React from "react";
import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";

// shared/articles.ts
var columns = {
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
function section(league) {
  let key = league.toLowerCase();
  return ["soccer", "worldcup2026", "football"].includes(key) ? "football" : ["nba", "mlb", "wnba", "npb"].includes(key) ? key : "analysis";
}

// server/articles.tsx
init_db();
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var base = "https://qmaoball.com", brand = "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78", image = base + "/share.webp", fmt = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function reviewedAlias(data) {
  let pair = data.picks.filter((p) => p.isPublished === !0 && p.isPublic === !0 && p.isTest === !1 && (p.id < 402 || p.id > 1289) && p.analysis.length < 512 && createHash("sha256").update(p.analysis.replace(/\s/g, "")).digest("hex") === "70d37c67c5247ca1c5020e5fd81b22f3c96508f4d9c7c9b113b5bad8b4e60b3d");
  if (pair.length !== 2) return;
  let game = (p) => JSON.stringify([p.gameDate, p.gameTime, p.league, p.homeTeam, p.awayTeam, p.pickType, p.pickDirection]);
  if (game(pair[0]) !== game(pair[1])) return;
  let [primary, other] = pair.sort((a, b) => +a.createdAt - +b.createdAt || a.id - b.id);
  return { from: other.id, to: primary.id };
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
      title: p.gameDate + " " + p.league + "\uFF5C" + p.awayTeam + " vs " + p.homeTeam + " \u8CFD\u4E8B\u5206\u6790",
      note: p.pickDirection
    })),
    ...data.posts.filter((p) => Object.hasOwn(columns, p.category)).map((p) => ({ ...p, modified: p.updatedAt, eventTime: "", path: "/articles/g-" + p.id, note: "" }))
  ].filter((p) => p.isPublished === !0 && p.isTest === !1 && p.body.replace(/^##\s+.*$/gm, "").trim() && p.title.trim()).map((p) => ({
    ...p,
    date: p.publishedAt ?? p.createdAt,
    updatedAt: new Date(Math.max(+(p.publishedAt ?? p.createdAt), +p.modified)),
    headline: p.title,
    summary: p.seoDescription?.trim() || p.title + "\uFF5C" + Array.from(
      p.body.replace(/^##\s+/gm, "").replace(/\s+/g, " ").trim()
    ).slice(0, 130).join("")
  })).sort((a, b) => +b.date - +a.date || b.id - a.id);
}
function List({ posts }) {
  return /* @__PURE__ */ jsx("div", { className: "stories", children: posts.map((p) => /* @__PURE__ */ jsxs("a", { href: p.path, children: [
    /* @__PURE__ */ jsxs("small", { children: [
      /* @__PURE__ */ jsx("b", { children: sections[p.category] }),
      "\u3000",
      fmt.format(p.date).split(" ")[0]
    ] }),
    /* @__PURE__ */ jsx("h2", { children: p.title }),
    /* @__PURE__ */ jsx("p", { children: p.summary })
  ] }, p.path)) });
}
function schema(value) {
  return /* @__PURE__ */ jsx(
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
function page(path3, all, p, key, offset) {
  let label = sections[key] || "\u8CFD\u4E8B\u5206\u6790\u8207\u77E5\u8B58\u5C08\u6B04", items = key ? all.filter((t2) => t2.category === key) : all, url = base + path3, title = p?.seoTitle?.trim() || (p?.title || label + (offset ? " \u7B2C " + (offset / 18 + 1) + " \u9801" : "")) + "\uFF5C" + brand, desc2 = p?.summary || label + (offset ? " \u7B2C " + (offset / 18 + 1) + " \u9801" : "") + "\uFF0C\u5F9E\u6BD4\u8CFD\u7BC0\u594F\u3001\u653B\u9632\u914D\u7F6E\u8207\u7403\u54E1\u8F2A\u66FF\uFF0C\u8B80\u61C2\u6578\u5B57\u80CC\u5F8C\u7684\u6230\u8853\u9078\u64C7\u3002", crumbs = [
    ["\u9996\u9801", "/"],
    ["\u6587\u7AE0", "/articles"],
    ...key ? [[label, "/articles/" + key]] : [],
    ...p ? [[p.title, path3]] : []
  ], related = all.filter((t2) => t2 !== p).sort((a, b) => +(b.category === key) - +(a.category === key)).slice(0, 3), link = encodeURIComponent(url), archive = "/articles" + (key ? "/" + key : "");
  return "<!doctype html>" + renderToStaticMarkup(
    /* @__PURE__ */ jsxs("html", { lang: "zh-Hant-TW", children: [
      /* @__PURE__ */ jsxs("head", { children: [
        /* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
        /* @__PURE__ */ jsx("meta", { name: "viewport", content: "width=device-width,initial-scale=1" }),
        /* @__PURE__ */ jsx("title", { children: title }),
        /* @__PURE__ */ jsx("meta", { name: "description", content: desc2 }),
        /* @__PURE__ */ jsx("link", { rel: "canonical", href: url }),
        !items.length && /* @__PURE__ */ jsx("meta", { name: "robots", content: "noindex, follow" }),
        /* @__PURE__ */ jsx("link", { rel: "stylesheet", href: "/reading.css" }),
        Object.entries({
          title,
          description: desc2,
          url,
          type: p ? "article" : "website",
          image,
          site_name: brand,
          locale: "zh_TW"
        }).map(([k, v]) => /* @__PURE__ */ jsx("meta", { property: "og:" + k, content: v }, k)),
        /* @__PURE__ */ jsx("meta", { name: "twitter:card", content: "summary_large_image" }),
        schema({
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([name, href], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: base + href
          }))
        }),
        p && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("meta", { name: "author", content: "\u6372\u6BDB\u53D4" }),
          p.publishedAt && /* @__PURE__ */ jsx("meta", { property: "article:published_time", content: p.date.toISOString() }),
          /* @__PURE__ */ jsx(
            "meta",
            {
              property: "article:modified_time",
              content: p.updatedAt.toISOString()
            }
          ),
          schema({
            "@type": "Article",
            headline: p.headline,
            description: desc2,
            image: [image],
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
      /* @__PURE__ */ jsxs("body", { children: [
        /* @__PURE__ */ jsx("header", { children: /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("a", { href: "/", children: [
            /* @__PURE__ */ jsx("img", { src: "/avatar-192.webp?v=35490c11f19e", alt: "", width: "36", height: "36" }),
            brand
          ] }),
          /* @__PURE__ */ jsx("a", { href: "/record", children: "\u516C\u958B\u7D00\u9304 \u2197" })
        ] }) }),
        /* @__PURE__ */ jsxs("main", { children: [
          /* @__PURE__ */ jsx("nav", { "aria-label": "\u9EB5\u5305\u5C51", children: crumbs.slice(0, p ? -1 : void 0).map(([name, href], i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
            i > 0 ? "\u3000/\u3000" : "",
            /* @__PURE__ */ jsx("a", { href, children: name })
          ] }, href)) }),
          p ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("article", { children: [
              /* @__PURE__ */ jsxs("small", { children: [
                /* @__PURE__ */ jsx("b", { children: label }),
                "\u3000\uFF0F\u3000\u7D04",
                " ",
                Math.max(1, Math.ceil(p.body.length / 400)),
                " \u5206\u9418\u95B1\u8B80"
              ] }),
              /* @__PURE__ */ jsx("h1", { children: p.title }),
              /* @__PURE__ */ jsxs("div", { className: "author", children: [
                /* @__PURE__ */ jsxs("strong", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [
                  /* @__PURE__ */ jsx("img", { src: "/avatar-192.webp?v=35490c11f19e", width: "32", height: "32", alt: "", style: { borderRadius: "50%", objectFit: "cover" } }),
                  "\u6372\u6BDB\u53D4"
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  p.publishedAt ? "\u767C\u5E03 " : "\u539F\u59CB\u5EFA\u6A94 ",
                  /* @__PURE__ */ jsx("time", { dateTime: p.date.toISOString(), children: fmt.format(p.date) })
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  "\u66F4\u65B0",
                  " ",
                  /* @__PURE__ */ jsx("time", { dateTime: p.updatedAt.toISOString(), children: fmt.format(p.updatedAt) })
                ] })
              ] }),
              p.eventTime && /* @__PURE__ */ jsxs("p", { children: [
                "\u53F0\u7063\u958B\u8CFD\u6642\u9593 ",
                p.eventTime
              ] }),
              p.note && /* @__PURE__ */ jsxs("aside", { children: [
                "\u672C\u5834\u89C0\u9EDE\u3000",
                /* @__PURE__ */ jsx("strong", { children: p.note })
              ] }),
              !p.body.trimStart().startsWith("## ") && /* @__PURE__ */ jsx("h2", { children: p.note ? "\u8CFD\u4E8B\u62C6\u89E3" : "\u89C0\u5BDF\u91CD\u9EDE" }),
              p.body.trim().split(/\r?\n/).map(
                (line, i) => line.startsWith("## ") ? /* @__PURE__ */ jsx("h2", { children: line.slice(3) }, i) : line.trim() ? /* @__PURE__ */ jsx("p", { children: /^https:\/\/(www\.nba\.com|statsdmz\.nba\.com|www\.mlb\.com)\/\S+$/.test(line) ? /* @__PURE__ */ jsx("a", { style: { overflowWrap: "anywhere" }, href: line, rel: "noreferrer", children: line }) : line }, i) : null
              ),
              /* @__PURE__ */ jsxs("div", { className: "share", children: [
                "\u5206\u4EAB\u6587\u7AE0",
                /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: "https://social-plugins.line.me/lineit/share?url=" + link,
                    children: "LINE"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: "https://www.facebook.com/sharer/sharer.php?u=" + link,
                    children: "Facebook"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: "mailto:?subject=" + encodeURIComponent(p.title) + "&body=" + link,
                    children: "Email"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsx("h2", { children: "\u5EF6\u4F38\u95B1\u8B80" }),
            /* @__PURE__ */ jsx(List, { posts: related }),
            /* @__PURE__ */ jsxs("a", { href: archive, children: [
              "\u66F4\u591A",
              label,
              " \u2192"
            ] })
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("small", { children: [
              /* @__PURE__ */ jsx("b", { children: "QMAOBALL" }),
              "\u3000\uFF0F\u3000\u6DF1\u5EA6\u95B1\u8B80"
            ] }),
            /* @__PURE__ */ jsx("h1", { children: label }),
            /* @__PURE__ */ jsx("div", { className: "topics", children: ["", ...Object.keys(sections)].map((k) => /* @__PURE__ */ jsx(
              "a",
              {
                "aria-current": k === key ? "page" : void 0,
                href: k ? "/articles/" + k : "/articles",
                children: sections[k] || "\u5168\u90E8"
              },
              k
            )) }),
            !items.length && /* @__PURE__ */ jsxs("p", { children: [
              "\u9019\u500B\u5206\u985E\u5C1A\u7121\u516C\u958B\u6587\u7AE0\u3002",
              /* @__PURE__ */ jsx("a", { href: "/articles", children: "\u700F\u89BD\u5168\u90E8\u6587\u7AE0 \u2192" })
            ] }),
            /* @__PURE__ */ jsx(List, { posts: items.slice(offset, offset + 18) }),
            /* @__PURE__ */ jsxs("div", { className: "topics", children: [
              offset > 0 && /* @__PURE__ */ jsx(
                "a",
                {
                  href: archive + (offset === 18 ? "" : "/page/" + offset / 18),
                  children: "\u2190 \u4E0A\u4E00\u9801"
                }
              ),
              offset + 18 < items.length && /* @__PURE__ */ jsx("a", { href: archive + "/page/" + (offset / 18 + 2), children: "\u4E0B\u4E00\u9801 \u2192" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("footer", { children: [
          "\xA9 ",
          brand,
          "\u3000\xB7\u3000",
          /* @__PURE__ */ jsx("a", { href: "/articles", children: "\u5168\u90E8\u6587\u7AE0" })
        ] })
      ] })
    ] })
  );
}
function registerArticles(app2, load = articlesData) {
  app2.get(["/articles", "/articles/*", "/sitemap.xml"], async (req, res) => {
    res.set("Cache-Control", "private, no-store, must-revalidate");
    try {
      let path3 = req.path;
      if (path3 !== path3.toLowerCase()) return res.redirect(301, path3.toLowerCase());
      if (path3.endsWith("/"))
        return res.redirect(301, path3.replace(/\/+$/, ""));
      let data = await load(path3), alias = reviewedAlias(data);
      if (alias && path3 === "/articles/p-" + alias.from) return res.redirect(302, "/articles/p-" + alias.to);
      let all = build(data, alias);
      if (path3 === "/sitemap.xml") {
        let paths = [
          "/",
          "/record",
          ...all.length ? ["/articles"] : [],
          ...Array.from(new Set(all.map((p2) => "/articles/" + p2.category)))
        ], entry = (path4, date) => "<url><loc>" + base + path4 + "</loc>" + (date ? "<lastmod>" + date.toISOString() + "</lastmod>" : "") + "</url>";
        return res.type("application/xml").send(
          '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map((t2) => entry(t2)).join("") + all.map((t2) => entry(t2.path, t2.updatedAt)).join("") + "</urlset>"
        );
      }
      let p = all.find((t2) => t2.path === path3), match = /^\/articles(?:\/([a-z]+))?(?:\/page\/([1-9]\d*))?$/.exec(
        path3
      ), key = p?.category || match?.[1] || "", offset = (Number(match?.[2] || 1) - 1) * 18;
      return !p && (!match || match[2] === "1" || key && !Object.hasOwn(sections, key) || offset && offset >= all.filter((t2) => !key || t2.category === key).length) ? res.status(404).set("X-Robots-Tag", "noindex").send("\u627E\u4E0D\u5230\u6587\u7AE0") : res.type("html").send(page(path3, all, p, key, offset));
    } catch {
      res.status(503).set("Retry-After", "120").send("\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002");
    }
  });
}
async function homeShell(shell, load = articlesData) {
  let items = build(await load()).slice(0, 6);
  return injectPrerenderedHome(
    shell.replace(/<meta\s+name="viewport"[^>]*>/, '$&<link rel="preload" as="image" media="(max-width: 767px)" href="/court-mobile.webp" fetchpriority="high"><link rel="preload" as="image" media="(min-width: 768px)" href="/court.webp" fetchpriority="high">'),
    renderToStaticMarkup(
      /* @__PURE__ */ jsxs("main", { className: "container py-12", children: [
        /* @__PURE__ */ jsx("a", { href: "/articles", children: "\u8CFD\u4E8B\u5206\u6790\u8207\u77E5\u8B58\u5C08\u6B04 \u2192" }),
        /* @__PURE__ */ jsx("a", { href: "/record", children: "\u516C\u958B\u7D00\u9304" }),
        /* @__PURE__ */ jsx(List, { posts: items })
      ] })
    )
  );
}

// server/_core/static.ts
init_db();

// scripts/prerender-record.tsx
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToStaticMarkup as renderToStaticMarkup2 } from "react-dom/server";

// client/src/components/PublicRecordContent.tsx
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";

// shared/publicRecord.ts
var RECORD_TITLE = "\u516C\u958B\u7D00\u9304\uFF5C\u6372\u6BDB\u53D4\u7684\u7D50\u69CB\u5B78", RECORD_DESCRIPTION = "\u4F9D\u65E5\u671F\u5B8C\u6574\u5217\u51FA\u516C\u958B\u63A8\u85A6\u7684\u5C0D\u6230\u3001\u65B9\u5411\u8207\u7D50\u679C\uFF0C\u904E\u8207\u6C92\u904E\u90FD\u4FDD\u7559\u3002", RECORD_HEADLINE = "\u6211\u5728\u6BCF\u4E00\u5F35\u63A8\u85A6\u88E1\u90FD\u6703\u5148\u5BEB\u660E\u300E\u9019\u5F35\u6703\u6B7B\u5728\u54EA\u300F\u3002", RECORD_LINE_URL = "https://line.me/ti/p/GAcasRER3a", RECORD_RESULTS = {
  win: { label: "\u2705 \u904E", className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-400" },
  lose: { label: "\u274C \u6C92\u904E", className: "border-red-400/30 bg-red-400/10 text-red-400" },
  push: { label: "\u2796 \u8D70\u6C34", className: "border-yellow-400/30 bg-yellow-400/10 text-yellow-400" },
  pending: { label: "\u23F3 \u9032\u884C\u4E2D", className: "border-primary/30 bg-primary/10 text-primary" }
};
function sortPublicRecords(records) {
  return [...records].sort((a, b) => b.gameDate.localeCompare(a.gameDate));
}
function formatPublicRecordDate(gameDate) {
  return gameDate.replace(/-/g, ".");
}

// client/src/components/PublicRecordContent.tsx
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function ResultBadge({ result }) {
  let display = RECORD_RESULTS[result];
  return /* @__PURE__ */ jsx2("span", { "data-record-result": result, className: `inline-flex shrink-0 items-center whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-semibold ${display.className}`, children: display.label });
}
function LineLink({ sticky = !1 }) {
  return /* @__PURE__ */ jsxs2(
    "a",
    {
      "data-record-line": sticky ? "sticky" : "footer",
      href: RECORD_LINE_URL,
      target: "_blank",
      rel: "noopener noreferrer",
      className: `flex items-center justify-center gap-2 rounded-xl bg-[#06c755] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#05b34c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06c755] ${sticky ? "h-[min(52px,8svh)] w-full" : "min-h-14 w-full md:w-[400px]"}`,
      children: [
        /* @__PURE__ */ jsx2(MessageCircle, { className: "h-5 w-5 shrink-0", "aria-hidden": "true" }),
        "\u52A0\u5165 LINE\uFF0C\u770B\u4ECA\u5929\u9019\u4E00\u5F35\u600E\u9EBC\u62C6"
      ]
    }
  );
}
function PublicRecordContent({ records, isLoading = !1, error = !1 }) {
  let picks = sortPublicRecords(records);
  return /* @__PURE__ */ jsxs2("div", { "data-public-record-page": !0, className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsx2("nav", { className: "border-b border-border/50 bg-background", "aria-label": "\u516C\u958B\u7D00\u9304\u5C0E\u89BD", children: /* @__PURE__ */ jsxs2("div", { className: "mx-auto flex h-14 max-w-[960px] items-center justify-between px-4 md:h-16 md:px-6 lg:px-0", children: [
      /* @__PURE__ */ jsxs2("a", { href: "/", className: "flex items-center gap-2 text-sm font-semibold hover:text-primary", children: [
        /* @__PURE__ */ jsx2(ArrowLeft, { className: "h-4 w-4", "aria-hidden": "true" }),
        /* @__PURE__ */ jsx2("span", { children: "\u6372\u6BDB\u53D4\u7D50\u69CB\u5B78" })
      ] }),
      /* @__PURE__ */ jsx2("span", { className: "text-xs tracking-[0.1em] text-muted-foreground", children: "\u516C\u958B\u7D00\u9304" })
    ] }) }),
    /* @__PURE__ */ jsxs2("main", { className: "mx-auto max-w-[960px] px-4 pb-28 md:px-6 md:pb-12 lg:px-0", children: [
      /* @__PURE__ */ jsxs2("header", { "data-record-header": !0, className: "py-9 text-center md:py-12 lg:py-14", children: [
        /* @__PURE__ */ jsx2("h1", { className: "text-[24px] font-bold leading-relaxed tracking-[-0.02em] md:text-[30px] lg:text-[34px]", children: RECORD_HEADLINE }),
        /* @__PURE__ */ jsx2("p", { className: "mt-4 text-xs text-muted-foreground/65", children: "\u65E5\u671F\u7686\u70BA\u53F0\u7063\u6642\u9593" }),
        error && /* @__PURE__ */ jsx2("p", { role: "status", className: "mx-auto mt-4 max-w-md text-sm text-muted-foreground", children: "\u6700\u65B0\u8CC7\u6599\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\uFF0C\u5148\u986F\u793A\u6700\u8FD1\u4E00\u6B21\u516C\u958B\u7D00\u9304\u3002" })
      ] }),
      /* @__PURE__ */ jsx2("section", { "data-record-list": !0, "aria-label": "\u9010\u5834\u516C\u958B\u7D00\u9304", children: picks.length === 0 ? /* @__PURE__ */ jsx2("p", { role: "status", className: "rounded-xl border border-border/40 bg-card/50 px-5 py-10 text-center text-sm text-muted-foreground", children: isLoading ? "\u7D00\u9304\u8B80\u53D6\u4E2D\u2026" : "\u76EE\u524D\u5C1A\u672A\u520A\u767B\u7D00\u9304\u3002" }) : /* @__PURE__ */ jsxs2(Fragment2, { children: [
        /* @__PURE__ */ jsx2("div", { "data-record-mobile": !0, className: "space-y-3 md:hidden", children: picks.map((pick) => /* @__PURE__ */ jsxs2("article", { "data-record-card": !0, "data-record-id": pick.id, className: "min-w-0 rounded-xl border border-border/40 bg-card/60 p-4", children: [
          /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
            /* @__PURE__ */ jsx2("time", { dateTime: pick.gameDate, className: "font-display text-sm text-muted-foreground", children: formatPublicRecordDate(pick.gameDate) }),
            /* @__PURE__ */ jsx2(ResultBadge, { result: pick.result })
          ] }),
          /* @__PURE__ */ jsx2("h2", { className: "mt-3 break-words text-base font-semibold leading-relaxed", children: pick.hasArticle || pick.analysis?.trim() ? /* @__PURE__ */ jsxs2("a", { className: "hover:underline", href: `/articles/p-${pick.id}`, children: [
            pick.awayTeam,
            " @ ",
            pick.homeTeam
          ] }) : /* @__PURE__ */ jsxs2(Fragment2, { children: [
            pick.awayTeam,
            " @ ",
            pick.homeTeam
          ] }) }),
          /* @__PURE__ */ jsx2("p", { className: "mt-3 break-words text-sm font-medium leading-relaxed text-primary", children: pick.pickDirection })
        ] }, pick.id)) }),
        /* @__PURE__ */ jsx2("div", { "data-record-table-wrap": !0, className: "hidden rounded-xl border border-border/40 bg-card/50 md:block", children: /* @__PURE__ */ jsxs2("table", { "data-record-table": !0, className: "w-full table-fixed border-separate border-spacing-0 text-left text-sm", children: [
          /* @__PURE__ */ jsx2("caption", { className: "sr-only", children: "\u9010\u5834\u516C\u958B\u7D00\u9304\uFF0C\u65E5\u671F\u7686\u70BA\u53F0\u7063\u6642\u9593\uFF0C\u6700\u65B0\u7D00\u9304\u5728\u4E0A\u3002" }),
          /* @__PURE__ */ jsxs2("colgroup", { children: [
            /* @__PURE__ */ jsx2("col", { className: "w-[120px] lg:w-[140px]" }),
            /* @__PURE__ */ jsx2("col", {}),
            /* @__PURE__ */ jsx2("col", { className: "w-[180px] lg:w-[250px]" }),
            /* @__PURE__ */ jsx2("col", { className: "w-[110px] lg:w-[120px]" })
          ] }),
          /* @__PURE__ */ jsx2("thead", { className: "text-xs text-muted-foreground", children: /* @__PURE__ */ jsxs2("tr", { children: [
            /* @__PURE__ */ jsx2("th", { scope: "col", className: "sticky top-0 z-10 rounded-tl-xl border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u65E5\u671F" }),
            /* @__PURE__ */ jsx2("th", { scope: "col", className: "sticky top-0 z-10 border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u5C0D\u6230" }),
            /* @__PURE__ */ jsx2("th", { scope: "col", className: "sticky top-0 z-10 border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u65B9\u5411" }),
            /* @__PURE__ */ jsx2("th", { scope: "col", className: "sticky top-0 z-10 rounded-tr-xl border-b border-border/50 bg-card px-4 py-4 font-medium", children: "\u7D50\u679C" })
          ] }) }),
          /* @__PURE__ */ jsx2("tbody", { children: picks.map((pick) => /* @__PURE__ */ jsxs2("tr", { "data-record-row": !0, "data-record-id": pick.id, className: "hover:bg-muted/35", children: [
            /* @__PURE__ */ jsx2("td", { className: "border-b border-border/25 px-4 py-5 align-top font-display text-muted-foreground", children: formatPublicRecordDate(pick.gameDate) }),
            /* @__PURE__ */ jsx2("td", { className: "break-words border-b border-border/25 px-4 py-5 align-top font-medium leading-relaxed", children: pick.hasArticle || pick.analysis?.trim() ? /* @__PURE__ */ jsxs2("a", { className: "hover:underline", href: `/articles/p-${pick.id}`, children: [
              pick.awayTeam,
              " @ ",
              pick.homeTeam
            ] }) : /* @__PURE__ */ jsxs2(Fragment2, { children: [
              pick.awayTeam,
              " @ ",
              pick.homeTeam
            ] }) }),
            /* @__PURE__ */ jsx2("td", { className: "break-words border-b border-border/25 px-4 py-5 align-top font-medium leading-relaxed text-primary", children: pick.pickDirection }),
            /* @__PURE__ */ jsx2("td", { className: "border-b border-border/25 px-4 py-5 align-top", children: /* @__PURE__ */ jsx2(ResultBadge, { result: pick.result }) })
          ] }, pick.id)) })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsxs2("footer", { className: "flex flex-col items-center pt-10 md:pt-12", children: [
        /* @__PURE__ */ jsx2(LineLink, {}),
        /* @__PURE__ */ jsxs2("a", { href: "/", className: "mt-6 inline-flex items-center gap-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground", children: [
          "\u56DE\u9996\u9801",
          /* @__PURE__ */ jsx2(ArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx2("div", { "data-record-sticky": !0, className: "fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/95 px-4 pt-2 [padding-bottom:max(8px,env(safe-area-inset-bottom))] [max-height:12svh] md:hidden", children: /* @__PURE__ */ jsx2(LineLink, { sticky: !0 }) })
  ] });
}

// scripts/prerender-record.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
function renderRecordDocument(template, records) {
  let marker = '<div id="root"></div>';
  if (!template.includes(marker)) throw new Error("Missing empty root for /record SSG");
  let snapshot = records.map(({ id, gameDate, homeTeam, awayTeam, pickDirection, result, analysis }) => ({ id, gameDate, homeTeam, awayTeam, pickDirection, result, ...analysis?.trim() ? { hasArticle: !0 } : {} })), safeJson = JSON.stringify(snapshot).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029"), head = template.replace(/<title>[^<]*<\/title>/, () => `<title>${RECORD_TITLE}</title>`).replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${RECORD_DESCRIPTION}" />`).replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="https://qmaoball.com/record" />').replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="https://qmaoball.com/record" />').replace(/<meta property="og:title"[^>]*>/, () => `<meta property="og:title" content="${RECORD_TITLE}" />`).replace(/<meta property="og:description"[^>]*>/, () => `<meta property="og:description" content="${RECORD_DESCRIPTION}" />`).replace(/<meta name="twitter:title"[^>]*>/, () => `<meta name="twitter:title" content="${RECORD_TITLE}" />`).replace(/<meta name="twitter:description"[^>]*>/, () => `<meta name="twitter:description" content="${RECORD_DESCRIPTION}" />`).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, ""), body = renderToStaticMarkup2(/* @__PURE__ */ jsx3(PublicRecordContent, { records }));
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
  app2.use((_req, res, next) => {
    res.set({ "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Content-Security-Policy": "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" }), next();
  }), app2.use((req, res, next) => {
    if (process.env.PUBLIC_READS_PAUSED === "1" && (/^\/(?:$|record(?:\/|$)|articles(?:\/|$)|sitemap\.xml$)/i.test(req.path) || /^\/api\/trpc\//i.test(req.path) && /picks\.(record|published|stats)/i.test(req.path))) {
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
function serveStatic(app2, dist2 = path.resolve(process.cwd(), "dist/public"), preview = !1) {
  let shell = fs.readFileSync(path.join(dist2, "index.html"), "utf8");
  preview && (shell = shell.replace(/<script id="meta-[\s\S]*?<\/script>/g, "").replace(/<noscript>[\s\S]*?<\/noscript>/g, "")), app2.get(/^\/assets\/([\w.-]+\.(?:js|css))$/, (req, res, next) => {
    res.vary("Accept-Encoding");
    let name = req.params[0], file = path.join(dist2, "assets", name + ".br");
    if (!req.acceptsEncodings("br") || !fs.existsSync(file)) return next();
    res.set({ "Content-Encoding": "br", "Cache-Control": "public, max-age=31536000, immutable" }), res.type(name.endsWith(".js") ? "application/javascript" : "text/css").sendFile(file);
  }), registerArticles(app2), app2.get("/record/", (req, res, next) => req.path === "/record/" ? res.redirect(301, "/record") : next()), app2.get("/index.html", (_, res) => res.redirect(301, "/")), app2.get(
    ["/admin", "/admin/login"],
    (_, res) => res.send(
      shell.replace(
        /<link rel="canonical"[^>]*>|<meta (?:property="og:|name="twitter:)[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g,
        ""
      ).replace("index, follow", "noindex, nofollow")
    )
  ), app2.get(["/", "/record"], async (req, res) => {
    res.set("Cache-Control", "private, no-store, must-revalidate");
    try {
      res.send(
        req.path === "/" ? await homeShell(shell) : renderRecordDocument(shell, await getAllPublishedRecordPicks())
      );
    } catch {
      req.path === "/" ? res.status(503).send(shell) : res.status(503).send("\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u7D00\u9304");
    }
  }), app2.use(
    express.static(dist2, {
      index: !1,
      setHeaders(res, file) {
        file.includes(path.sep + "assets" + path.sep) ? res.setHeader("Cache-Control", "public, max-age=31536000, immutable") : (file.endsWith(".webp") || file.endsWith(".css")) && res.setHeader("Cache-Control", "public, max-age=86400");
      }
    })
  ), app2.use(
    (_req, res) => res.status(404).set("X-Robots-Tag", "noindex").send("\u627E\u4E0D\u5230\u9801\u9762")
  );
}

// handover/portable-server.ts
import "dotenv/config";
import express2 from "express";
import { createServer } from "node:http";
import path2 from "node:path";
import { existsSync } from "node:fs";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// shared/const.ts
var COOKIE_NAME = "app_session_id";
var UNAUTHED_ERR_MSG = "Please login (10001)", NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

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
import { z } from "zod";

// server/_core/notification.ts
import { TRPCError } from "@trpc/server";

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
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required."
    });
  if (!isNonEmptyString(input.content))
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required."
    });
  let title = trimValue(input.title), content = trimValue(input.content);
  if (title.length > TITLE_MAX_LENGTH)
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`
    });
  if (content.length > CONTENT_MAX_LENGTH)
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`
    });
  return { title, content };
};
async function notifyOwner(payload) {
  let { title, content } = validatePayload(payload);
  if (!ENV.forgeApiUrl)
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured."
    });
  if (!ENV.forgeApiKey)
    throw new TRPCError({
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
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
}), router = t.router, publicProcedure = t.procedure, requireUser = t.middleware(async (opts) => {
  let { ctx, next } = opts;
  if (!ctx.user)
    throw new TRPCError2({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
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
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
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
    z.object({
      timestamp: z.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: !0
  })),
  notifyOwner: adminProcedure.input(
    z.object({
      title: z.string().min(1, "title is required"),
      content: z.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => ({
    success: await notifyOwner(input)
  }))
});

// server/routers.ts
init_db();
import { z as z2 } from "zod";
var seoFields = {
  seoTitle: z2.string().trim().max(160).optional(),
  seoDescription: z2.string().trim().max(320).optional(),
  isTest: z2.boolean().optional()
}, pickInputSchema = z2.object({
  ...seoFields,
  gameDate: z2.string().min(1),
  gameTime: z2.string().nullable().optional(),
  league: z2.enum([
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
  homeTeam: z2.string().min(1),
  awayTeam: z2.string().min(1),
  pickType: z2.enum(["spread", "total", "moneyline"]),
  pickDirection: z2.string().min(1),
  analysis: z2.string().trim().min(1),
  confidence: z2.number().min(1).max(10).default(5),
  isPublished: z2.boolean().default(!0),
  isPublic: z2.boolean().default(!1)
}), appRouter = router({
  system: systemRouter,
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
      z2.object({
        ...seoFields,
        id: z2.number().int().positive().optional(),
        title: z2.string().trim().min(1).max(200),
        category: z2.string().refine((c) => Object.hasOwn(columns, c)),
        body: z2.string().trim().min(1).max(15e3),
        isTest: z2.boolean(),
        isPublished: z2.boolean()
      })
    ).mutation(({ input }) => saveGuide(input))
  }),
  picks: router({
    /** 公開：取得已發布的推薦（訪客可見） */
    published: publicProcedure.input(
      z2.object({ limit: z2.number().min(1).max(50).default(10) }).optional()
    ).query(async ({ input }) => getPublishedPicks(input?.limit ?? 10)),
    /** 公開：三區塊共用 2026-10-01 起的已結算及已發布待結算來源，不分頁。 */
    record: publicProcedure.query(() => getAllPublishedRecordPicks()),
    /** 公開：取得戰績統計 */
    stats: publicProcedure.query(async () => getPickStats()),
    /** 管理員：取得所有推薦（含未發布） */
    all: adminProcedure.input(
      z2.object({ limit: z2.number().min(1).max(100).default(50) }).optional()
    ).query(async ({ input }) => getAllPicks(input?.limit ?? 50)),
    /** 管理員：取得單筆推薦 */
    byId: adminProcedure.input(z2.object({ id: z2.number() })).query(async ({ input }) => getPickById(input.id)),
    /** 管理員：新增推薦 */
    create: adminProcedure.input(pickInputSchema).mutation(async ({ input, ctx }) => (await createPick({
      ...input,
      createdBy: ctx.user.id
    }), { success: !0 })),
    /** 管理員：更新推薦 */
    update: adminProcedure.input(
      z2.object({
        id: z2.number(),
        data: z2.object({
          ...seoFields,
          gameDate: z2.string().min(1).optional(),
          gameTime: z2.string().nullable().optional(),
          league: z2.enum([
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
          homeTeam: z2.string().min(1).optional(),
          awayTeam: z2.string().min(1).optional(),
          pickType: z2.enum(["spread", "total", "moneyline"]).optional(),
          pickDirection: z2.string().min(1).optional(),
          analysis: z2.string().trim().min(1).optional(),
          confidence: z2.number().min(1).max(10).optional(),
          isPublished: z2.boolean().optional(),
          isPublic: z2.boolean().optional(),
          result: z2.enum(["pending", "win", "lose", "push"]).optional()
        })
      })
    ).mutation(async ({ input }) => {
      let updateData = {};
      for (let [key, value] of Object.entries(input.data))
        value !== void 0 && (updateData[key] = value);
      return await updatePick(input.id, updateData), { success: !0 };
    }),
    /** 管理員：刪除推薦 */
    delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => (await deletePick(input.id), { success: !0 })),
    /** 管理員：手動觸發結算（指定日期或預設昨天） */
    settle: adminProcedure.input(z2.object({ date: z2.string().optional() }).optional()).mutation(async ({ input }) => ({ success: !1, message: "\u81EA\u52D5\u7D50\u7B97\u672A\u555F\u7528\uFF0C\u4FDD\u7559\u5F85\u5B9A", results: [] }))
  }),
  videos: router({
    /** 公開：取得啟用中的精選影片 */
    active: publicProcedure.query(async () => getActiveVideos()),
    /** 管理員：取得所有影片 */
    all: adminProcedure.query(async () => getAllVideos()),
    /** 管理員：新增影片 */
    create: adminProcedure.input(
      z2.object({
        title: z2.string().min(1),
        description: z2.string().optional(),
        videoUrl: z2.string().url(),
        thumbnailUrl: z2.string().url().optional(),
        videoType: z2.enum(["ig_reel", "youtube", "other"]).default("ig_reel"),
        sortOrder: z2.number().default(0),
        isActive: z2.boolean().default(!0)
      })
    ).mutation(async ({ input }) => (await createVideo(input), { success: !0 })),
    /** 管理員：更新影片 */
    update: adminProcedure.input(
      z2.object({
        id: z2.number(),
        data: z2.object({
          title: z2.string().min(1).optional(),
          description: z2.string().optional(),
          videoUrl: z2.string().url().optional(),
          thumbnailUrl: z2.string().url().optional(),
          videoType: z2.enum(["ig_reel", "youtube", "other"]).optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      })
    ).mutation(async ({ input }) => (await updateVideo(input.id, input.data), { success: !0 })),
    /** 管理員：刪除影片 */
    delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => (await deleteVideo(input.id), { success: !0 }))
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
import { SignJWT, jwtVerify } from "jose";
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
  async createSessionToken(openId, options = {}) {
    return this.signSession(
      {
        openId,
        appId: ENV.appId,
        name: options.name || "\u7BA1\u7406\u54E1"
      },
      options
    );
  }
  async signSession(payload, options = {}) {
    let issuedAt = Date.now(), expiresInMs = options.expiresInMs ?? 31536e6, expirationSeconds = Math.floor((issuedAt + expiresInMs) / 1e3);
    return new SignJWT(payload).setAudience("qmaoball-seo").setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuedAt(Math.floor(issuedAt / 1e3)).setExpirationTime(expirationSeconds).sign(this.getSessionSecret());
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
import { createHash as createHash2, timingSafeEqual as timingSafeEqual2 } from "node:crypto";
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
  let origin = req.headers.origin;
  if (!origin) return !0;
  try {
    let forwardedHost = req.headers["x-forwarded-host"], host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)?.split(",")[0]?.trim() || req.headers.host;
    return !!host && new URL(origin).host === host;
  } catch {
    return !1;
  }
}
function safeEqualText(left, right) {
  let leftDigest = createHash2("sha256").update(left).digest(), rightDigest = createHash2("sha256").update(right).digest();
  return timingSafeEqual2(leftDigest, rightDigest);
}
function recordFailure(key, now) {
  let current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + ATTEMPT_WINDOW_MS });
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
    let key = clientKey(req), now = Date.now(), attempt = attempts.get(key);
    if (attempt && attempt.resetAt > now && attempt.count >= MAX_ATTEMPTS) {
      res.setHeader("Retry-After", Math.ceil((attempt.resetAt - now) / 1e3)), res.status(429).json({ error: "Too many login attempts. Please try again later." });
      return;
    }
    let username = typeof req.body?.username == "string" ? req.body.username : "", password = typeof req.body?.password == "string" ? req.body.password : "";
    if (!(!!(ENV.adminUsername && ENV.adminPasswordHash && ENV.cookieSecret) && safeEqualText(username, ENV.adminUsername) && verifyPasswordHash(password, ENV.adminPasswordHash))) {
      recordFailure(key, now), res.status(401).json({ error: "\u5E33\u865F\u6216\u5BC6\u78BC\u932F\u8AA4" });
      return;
    }
    attempts.delete(key);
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
var root = process.cwd(), dist = path2.join(root, "dist/public");
if (!existsSync(path2.join(dist, "index.html")))
  throw new Error("Run build:portable first");
var { preparePublicReads: preparePublicReads2 } = await Promise.resolve().then(() => (init_db(), db_exports));
await preparePublicReads2();
var app = express2();
protect(app);
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express2.json({ limit: "50mb" }));
app.use(express2.urlencoded({ limit: "50mb", extended: !0 }));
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
