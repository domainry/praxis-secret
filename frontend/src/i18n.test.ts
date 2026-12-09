import assert from "node:assert/strict";
import test from "node:test";
import { resolveLocale, translator } from "./i18n";

test("locale resolution supports Chinese Japanese and English without backend translation", () => {
  assert.equal(resolveLocale("zh-Hans-CN"), "zh-CN");
  assert.equal(resolveLocale("ja"), "ja-JP");
  assert.equal(resolveLocale("fr-FR"), "en-US");
  assert.equal(translator("zh-CN").text("tenantBoundaryDescription").includes("跨租户"), true);
  assert.equal(translator("ja-JP").text("addSecret"), "Secret を追加");
  assert.equal(translator("en-US").text("page", { page: 2 }), "Page 2");
});
