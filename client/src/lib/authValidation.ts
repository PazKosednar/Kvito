/** Client-side checks for the sign-in / sign-up / password forms. The server validates everything again. */

export type AuthField = "name" | "email" | "code" | "password" | "terms";
/** i18n keys under `auth.errors`. */
export type AuthFieldError = "nameRequired" | "emailRequired" | "emailInvalid" | "codeInvalid" | "passwordRequired" | "passwordShort" | "termsRequired";
export type AuthErrors = Partial<Record<AuthField, AuthFieldError>>;

/** Order of the fields on screen: the first one with an error gets the focus. */
export const AUTH_FIELD_ORDER: readonly AuthField[] = ["name", "email", "code", "password", "terms"];

export interface AuthValues {
  name: string;
  email: string;
  password: string;
  code: string;
  acceptTerms: boolean;
}

export type AuthFormMode = "login" | "register" | "verify" | "forgot" | "reset";

/** Something@something.tld, no spaces. Deliberately loose; the server has the final word. */
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function emailError(email: string): AuthFieldError | undefined {
  const e = email.trim();
  if (!e) return "emailRequired";
  if (!EMAIL_RE.test(e)) return "emailInvalid";
  return undefined;
}

export function validateAuth(mode: AuthFormMode, v: AuthValues, opts: { passwordMin: number; codeLength: number }): AuthErrors {
  const errors: AuthErrors = {};
  const withEmail = mode === "login" || mode === "register" || mode === "forgot";
  const withCode = mode === "verify" || mode === "reset";
  const newPassword = mode === "register" || mode === "reset";

  if (mode === "register" && !v.name.trim()) errors.name = "nameRequired";
  if (withEmail) {
    const e = emailError(v.email);
    if (e) errors.email = e;
  }
  if (withCode && v.code.length !== opts.codeLength) errors.code = "codeInvalid";
  if (mode !== "forgot") {
    if (!v.password) errors.password = "passwordRequired";
    else if (newPassword && v.password.length < opts.passwordMin) errors.password = "passwordShort";
  }
  if (mode === "register" && !v.acceptTerms) errors.terms = "termsRequired";
  return errors;
}

export function firstInvalid(errors: AuthErrors): AuthField | undefined {
  return AUTH_FIELD_ORDER.find((f) => errors[f]);
}
