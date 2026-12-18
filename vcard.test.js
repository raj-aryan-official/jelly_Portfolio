import test from "node:test";
import assert from "node:assert/strict";
import { vCard } from "./src/utils/vcard.js";
import { profile } from "./src/config/profile.js";

test("vCard 3.0 field order and line endings", () => {
  assert.equal(
    vCard({ name: "Raj Aryan", role: "Developer" }),
    "BEGIN:VCARD\r\nVERSION:3.0\r\nN:Aryan;Raj;;;\r\nFN:Raj Aryan\r\nTITLE:Developer\r\nEND:VCARD\r\n",
  );
});
test("optional contact fields and text escaping", () => {
  const card = vCard({
    ...profile,
    role: "A,B;C\nD",
    email: "dev@example.org",
    portfolio: "https://example.org",
  });
  assert.ok(card.includes("TITLE:A\\,B\\;C\\nD"));
  assert.ok(
    card.includes(
      "EMAIL;TYPE=INTERNET:dev@example.org\r\nURL:https://example.org/",
    ),
  );
  assert.throws(() => vCard({ ...profile, email: "bad\nEMAIL:other" }));
  assert.throws(() => vCard({ ...profile, portfolio: "javascript:void(0)" }));
});
test("UTF-8 folding", () => {
  const role = "é".repeat(120);
  const card = vCard({ ...profile, role });
  assert.ok(card.split("\r\n").every((line) => Buffer.byteLength(line) <= 75));
  assert.ok(card.replaceAll("\r\n ", "").includes(role));
});
