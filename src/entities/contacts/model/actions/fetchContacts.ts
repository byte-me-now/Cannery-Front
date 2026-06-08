import type { ContactsSetState } from "src/entities/contacts/model/store.types.ts";
import getContacts from "src/entities/contacts/api/getContacts.ts";
import type { ApiError } from "src/entities/vacancy/api/types.ts";

const fetchContacts = async (set: ContactsSetState) => {
  set({ isLoading: true, error: null });
  try {
    console.log("пошла возня");
    const contacts = await getContacts();
    set({ phone: contacts.phone, telegram: contacts.telegram });
  } catch (error) {
    set({ error: error as ApiError });
  } finally {
    set({ isLoading: false });
  }
};

export default fetchContacts;
