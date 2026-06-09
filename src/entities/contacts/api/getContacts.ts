import { axiosInstance } from "src/shared/lib/axios/axiosInstance.ts";
import type { Contacts } from "src/entities/contacts/model/types.ts";

const getContacts = async () => {
  const { data } = await axiosInstance.get<Contacts>("/contacts");
  return data;
};

export default getContacts;
