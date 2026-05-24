import type { LoginFormFields } from "src/features/auth-login/model/types.ts";

export const formFields: {
  name: keyof LoginFormFields;
  type: "email" | "password";
  placeholder: string;
}[] = [
  { name: "email", type: "email", placeholder: "Email" },
  { name: "password", type: "password", placeholder: "Password" },
];
