import { Contact } from "../entities/Contact.js";

export interface IContactRepository {
  create(contact: Contact): Promise<Contact>;
  findAll(): Promise<Contact[]>;
  update(id: number, contact: Contact): Promise<Contact>;
  delete(id: number): Promise<void>;
}
