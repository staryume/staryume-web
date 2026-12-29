import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const page = read("warpmachina/alpha/index.html");
const COPY = new Function(
  `return ${page.slice(page.indexOf("const COPY = ") + 13, page.indexOf("const params =")).trim().replace(/;$/, "")}`
)();

const pickLang = new Function(
  `${page.slice(page.indexOf("function pickLang"), page.indexOf("let storedLang"))} return pickLang;`
)();

describe("Warp Machina alpha redeem page", () => {
  it("follows the site language, then the browser, and does not default to Chinese", () => {
    expect(pickLang("zh", "jp", ["en-US"])).toBe("zh");
    expect(pickLang("ja", "en", ["zh-Hant"])).toBe("jp");
    expect(pickLang("en-JP", null, ["zh-TW"])).toBe("en");
    expect(pickLang(null, "jp", ["zh-Hant-TW", "en-JP"])).toBe("jp");
    expect(pickLang(null, "en", ["ja-JP"])).toBe("en");
    expect(pickLang(null, "zh-Hant", ["en-US"])).toBe("zh");
    expect(pickLang(null, "", ["en-JP", "zh-Hant-TW", "ja-JP"])).toBe("en");
    expect(pickLang(null, null, ["ja"])).toBe("jp");
    expect(pickLang(null, null, ["zh-TW"])).toBe("zh");
    expect(pickLang(null, null, ["fr-FR"])).toBe("jp");
    expect(pickLang("", "nope", [])).toBe("jp");
  });

  it("prints the release as a Japan-time date that includes the year", () => {
    expect(page).toContain("timeZone: 'Asia/Tokyo'");
    expect(page).toContain("${get('year')}/${get('month')}/${get('day')} ${get('hour')}:${get('minute')}");
  });

  it("has the same complete copy in all three languages", () => {
    const keys = (o) => Object.entries(o).flatMap(([k, v]) => (typeof v === "object" ? keys(v).map((c) => `${k}.${c}`) : v ? k : []));
    expect(keys(COPY.en).sort()).toEqual(keys(COPY.jp).sort());
    expect(keys(COPY.zh).sort()).toEqual(keys(COPY.jp).sort());
  });

  it("explains every error the Worker can send", () => {
    expect(Object.keys(COPY.jp.errors).sort()).toEqual([
      "blockedCode", "emptyCode", "fileUnavailable", "invalidCode",
      "limitReached", "notReleased", "rateLimited", "serverError", "tokenExpired",
    ]);
    for (const lang of ["jp", "en", "zh"]) expect(COPY[lang].errors.rateLimited).toContain("{minutes}");
    for (const lang of ["jp", "en", "zh"]) expect(COPY[lang].waiting).toContain("{date}");
  });

  it("is allowed by the site CSP to reach the Worker it calls", () => {
    const host = page.match(/https:\/\/warp-machina-download\.[\w-]+\.workers\.dev/)[0];
    const csp = read("netlify.toml").match(/Content-Security-Policy = "([^"]+)"/)[1];
    expect(csp.match(/connect-src ([^;]+)/)[1].split(" ")).toContain(host);
  });

  it("stays unlisted: noindex, disallowed, and linked from no public page", () => {
    expect(page).toContain('content="noindex, nofollow"');
    expect(read("robots.txt")).toContain("Disallow: /warpmachina/alpha");
    const linked = [...readdirSync(root).filter((f) => /\.(html|js|xml)$/.test(f))].filter((f) => read(f).includes("warpmachina/alpha"));
    expect(linked).toEqual([]);
  });
});
