import assert from "node:assert/strict";
import test from "node:test";
import { getCasablancaStatus } from "./useOpenStatus";

test("uses Casablanca time before opening", () => {
  const status = getCasablancaStatus(new Date("2026-08-10T08:00:00Z"));
  assert.equal(status.isOpen, false);
  assert.equal(status.opensToday, true);
  assert.equal(status.opensAt, "09:30");
});

test("reports open during Casablanca business hours", () => {
  const status = getCasablancaStatus(new Date("2026-08-10T10:00:00Z"));
  assert.equal(status.isOpen, true);
  assert.equal(status.closesAt, "20:00");
});
