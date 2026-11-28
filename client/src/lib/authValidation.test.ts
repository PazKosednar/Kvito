import { describe, expect, it } from "vitest";
import { emailError, firstInvalid, validateAuth, type AuthValues } from "./authValidation";

const opts = { passwordMin: 8, codeLength: 6 };
const empty: AuthValues = { name: "", email: "", password: "", code: "", acceptTerms: false };
const good: AuthValues = { name: "Ana Novak", email: "ana@primer.si", password: "dolgo-geslo", code: "123456", acceptTerms: true };

describe("auth form validation", () => {
  it("reports every missing field on an empty sign-up, name first", () => {
    const errors = validateAuth("register", empty, opts);
    expect(errors).toEqual({ name: "nameRequired", email: "emailRequired", password: "passwordRequired", terms: "termsRequired" });
    expect(firstInvalid(errors)).toBe("name");
  });

  it("rejects an incomplete e-mail, a short password and unaccepted terms", () => {
    const errors = validateAuth("register", { ...good, email: "test@", password: "kratko", acceptTerms: false }, opts);
    expect(errors).toEqual({ email: "emailInvalid", password: "passwordShort", terms: "termsRequired" });
    expect(firstInvalid(errors)).toBe("email");
  });

  it("accepts a valid sign-up", () => {
    expect(validateAuth("register", good, opts)).toEqual({});
  });

  it("does not apply the length rule to signing in", () => {
    expect(validateAuth("login", { ...empty, email: "ana@primer.si", password: "x" }, opts)).toEqual({});
    expect(validateAuth("login", empty, opts)).toEqual({ email: "emailRequired", password: "passwordRequired" });
  });

  it("forgotten password needs only the e-mail", () => {
    expect(validateAuth("forgot", { ...empty, email: "ana@" }, opts)).toEqual({ email: "emailInvalid" });
    expect(validateAuth("forgot", { ...empty, email: "ana@primer.si" }, opts)).toEqual({});
  });

  it("new password needs the full code and a long enough password", () => {
    expect(validateAuth("reset", { ...empty, code: "123", password: "kratko" }, opts)).toEqual({ code: "codeInvalid", password: "passwordShort" });
  });

  it.each(["test@", "test", "@primer.si", "ana@primer", "ana @primer.si", "ana@primer."])("rejects %s", (email) => {
    expect(emailError(email)).toBe("emailInvalid");
  });

  it.each(["ana@primer.si", " ana.novak+kvito@mail.example.com "])("accepts %s", (email) => {
    expect(emailError(email)).toBeUndefined();
  });
});
