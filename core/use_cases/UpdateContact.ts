import type { IContactRepository } from "../repositories/IContactRepository.js";
import { Contact } from "../entities/Contact.js";

export class UpdateContact {
  constructor(private repo: IContactRepository) {}

  async execute(id: number, nome: string, telefone: string): Promise<Contact> {
    const contact = new Contact(id, nome, telefone);
    return await this.repo.update(id, contact);
  }
}
