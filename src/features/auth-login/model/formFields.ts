import type { LoginFormFields } from "src/features/auth-login/model/types.ts";
import i18n from "src/shared/i18n/index.ts";

export const formFields: {
  name: keyof LoginFormFields;
  type: "email" | "password";
  placeholder: string;
}[] = [
  { name: "email", type: "email", placeholder: i18n.t("auth.email") },
  { name: "password", type: "password", placeholder: i18n.t("auth.password") },
];
