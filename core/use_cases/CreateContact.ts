import type { IContactRepository } from "../repositories/IContactRepository.js";
import { Contact } from "../entities/Contact.js";

export class CreateContact {
  constructor(private repo: IContactRepository) {}

  async execute(nome: string, telefone: string): Promise<Contact> {
    const contact = new Contact(null, nome, telefone);
    console.log("Creating contact:", contact);
    return await this.repo.create(contact);
  }
}
