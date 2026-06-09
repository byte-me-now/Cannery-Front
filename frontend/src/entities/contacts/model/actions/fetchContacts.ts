import type { ContactsSetState } from "src/entities/contacts/model/store.types.ts";
import getContacts from "src/entities/contacts/api/getContacts.ts";
import type { ApiError } from "src/entities/vacancy/api/types.ts";
import { mockContacts } from "src/entities/vacancy/api/mock.ts";
import { USE_MOCKS } from "src/shared/config/env.ts";

const fetchContacts = async (set: ContactsSetState) => {
  set({ isLoading: true, error: null });
  try {
    if (USE_MOCKS) {
      set({ phone: mockContacts.phone, telegram: mockContacts.telegram });
    } else {
      const contacts = await getContacts();
      set({ phone: contacts.phone, telegram: contacts.telegram });
    }
  } catch (error) {
    set({ error: error as ApiError });
  } finally {
    set({ isLoading: false });
  }
};

export default fetchContacts;
