import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("module styles are scoped and do not reset console elements", async () => {
  const styles = await readFile(new URL("./styles.css", import.meta.url), "utf8");
  assert.equal(styles.includes("@layer base"), false);
  assert.equal(styles.includes(":root"), false);
  assert.equal(/^\s*(html|body|button|input|select|textarea|\*)\s*\{/m.test(styles), false);
  assert.equal(styles.includes(".ps-page"), true);
  assert.equal(styles.includes("prefers-reduced-motion"), true);
});
