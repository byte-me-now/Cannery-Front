import { create, type StateCreator } from "zustand";
import type {
  IContactsState,
  IContacts,
} from "src/entities/contacts/model/store.types.ts";
import fetchContacts from "src/entities/contacts/model/actions/fetchContacts.ts";
import { persist, createJSONStorage } from "zustand/middleware";

const initialState: IContacts = {
  phone: null,
  telegram: null,

  isLoading: false,
  error: null,
};

const contactsStore: StateCreator<
  IContactsState,
  [["zustand/persist", unknown]]
> = (set) => ({
  ...initialState,

  fetchContacts: () => fetchContacts(set),
});

export const useContactsStore = create<IContactsState>()(
  persist(contactsStore, {
    name: "contacts-store",
    storage: createJSONStorage(() => localStorage),
    partialize: (state) =>
      ({
        phone: state.phone,
        telegram: state.telegram,
      }) as IContactsState,
  }),
);
