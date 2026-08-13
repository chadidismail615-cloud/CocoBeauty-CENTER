import assert from "node:assert/strict";
import test from "node:test";
import { hasErrors, validateContact } from "./contactSchema";

test("accepts a valid contact enquiry", () => {
  const errors = validateContact({
    name: "Nadia",
    phone: "+212 600 000 000",
    email: "nadia@example.com",
    treatment: "Manucure",
    message: "Je souhaite prendre rendez-vous.",
  });
  assert.equal(hasErrors(errors), false);
});

test("rejects missing and oversized contact fields", () => {
  const errors = validateContact({ name: "", phone: "123", message: "x" });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.message);
});
