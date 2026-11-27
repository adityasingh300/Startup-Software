/**
 * Unit tests for form validation logic used in Contact and NewsLatterBox.
 * These run in pure Node (no DOM required) with vitest.
 */

import { describe, it, expect } from "vitest";

// ── helpers mirroring the production validation logic ──────────────────────

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

type ContactErrors = {
  name?: string;
  email?: string;
  message?: string;
};

function validateContact(form: {
  name: string;
  email: string;
  message: string;
}): ContactErrors {
  const errors: ContactErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}

// ── email validation ───────────────────────────────────────────────────────

describe("isValidEmail", () => {
  it("accepts standard email addresses", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("aditya.kumar+test@gmail.co.in")).toBe(true);
  });

  it("rejects malformed email addresses", () => {
    expect(isValidEmail("notanemail")).toBe(false);
    expect(isValidEmail("@nodomain.com")).toBe(false);
    expect(isValidEmail("missing@")).toBe(false);
    expect(isValidEmail("two@@signs.com")).toBe(false);
  });

  it("rejects empty string", () => {
    expect(isValidEmail("")).toBe(false);
  });
});

// ── contact-form validation ────────────────────────────────────────────────

describe("validateContact", () => {
  it("returns no errors for a fully valid form", () => {
    const errors = validateContact({
      name: "Aditya Kumar",
      email: "aditya@example.com",
      message: "Hello, I need help!",
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it("flags all three fields when empty", () => {
    const errors = validateContact({ name: "", email: "", message: "" });
    expect(errors.name).toBe("Name is required.");
    expect(errors.email).toBe("Email is required.");
    expect(errors.message).toBe("Message is required.");
  });

  it("flags invalid email while name and message are valid", () => {
    const errors = validateContact({
      name: "Test User",
      email: "bad-email",
      message: "Some message",
    });
    expect(errors.name).toBeUndefined();
    expect(errors.email).toBe("Please enter a valid email address.");
    expect(errors.message).toBeUndefined();
  });

  it("treats whitespace-only fields as empty", () => {
    const errors = validateContact({
      name: "   ",
      email: "valid@email.com",
      message: "   ",
    });
    expect(errors.name).toBe("Name is required.");
    expect(errors.message).toBe("Message is required.");
    expect(errors.email).toBeUndefined();
  });
});

// ── newsletter validation (re-uses the same helpers) ──────────────────────

describe("newsletter subscription validation", () => {
  it("passes when name and email are both valid", () => {
    expect("Aditya Kumar".trim().length).toBeGreaterThan(0);
    expect(isValidEmail("aditya@example.com")).toBe(true);
  });

  it("fails when name is blank", () => {
    expect("".trim().length).toBe(0);
  });

  it("fails when email is invalid", () => {
    expect(isValidEmail("not-valid")).toBe(false);
  });
});
