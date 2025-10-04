import type { IContactRepository } from "../repositories/IContactRepository.js";
import { Contact } from "../entities/Contact.js";

export class ListContacts {
  constructor(private repo: IContactRepository) {}

  async execute(): Promise<Contact[]> {
    return await this.repo.findAll();
  }
}
