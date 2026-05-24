export interface LoginFormFields {
  email: string;
  password: string;
}

export interface FieldValues {
  name: "email" | "password";
  type: string;
  placeholder: string;
}
