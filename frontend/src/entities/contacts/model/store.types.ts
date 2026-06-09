import type { ApiError } from "src/entities/vacancy/api/types.ts";
import type { StoreApi } from "zustand";

export interface IContacts {
  phone: string | null;
  telegram: string | null;

  isLoading: boolean;
  error: ApiError | null;
}

interface IActions {
  fetchContacts: () => Promise<void>;
}

export type ContactsSetState = StoreApi<IContactsState>["setState"];

export interface IContactsState extends IContacts, IActions {}
