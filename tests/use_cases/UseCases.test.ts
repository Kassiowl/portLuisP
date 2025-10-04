import { CreateContact } from "../../core/use_cases/CreateContact.js";
import { Contact } from "../../core/entities/Contact.js";

import type { IContactRepository } from "../../core/repositories/IContactRepository.js";

class FakeContactRepo implements IContactRepository {
  public contacts: Contact[] = [];
  async create(contact: Contact): Promise<Contact> {
    contact.id = this.contacts.length + 1;
    this.contacts.push(contact);
    return contact;
  }
  async findAll(): Promise<Contact[]> {
    return this.contacts;
  }
  async update(id: number, contact: Contact): Promise<Contact> {
    const idx = this.contacts.findIndex((c) => c.id === id);
    if (idx !== -1) this.contacts[idx] = contact;
    return contact;
  }
  async delete(id: number): Promise<void> {
    this.contacts = this.contacts.filter((c) => c.id !== id);
  }
}

describe("CreateContact UseCase", () => {
  it("deve criar um contato válido", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);

    const contact = await useCase.execute("João Silva", "(11) 91234-5678");

    expect(contact).toHaveProperty("id");
    expect(contact.nome).toBe("João Silva");
    expect(contact.telefone).toBe("(11) 91234-5678");
    expect(repo.contacts.length).toBe(1);
  });

  it("deve lançar erro se o nome for inválido", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);

    await expect(useCase.execute("João", "(11) 91234-5678"))
      .rejects
      .toThrow("Nome deve ter pelo menos duas palavras com 3 letras cada.");
  });

  it("deve lançar erro se o telefone for inválido", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);
    await expect(useCase.execute("João Silva", "11912345678"))
      .rejects
      .toThrow("Telefone inválido. Formato aceito: (xx) xxxxx-xxxx");
  });

  it("deve listar todos os contatos", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);
    
    await useCase.execute("João Silva", "(11) 91234-5678");
    await useCase.execute("Maria Santos", "(11) 98765-4321");
    
    const contacts = await repo.findAll();
    
    expect(contacts).toHaveLength(2);
    expect(contacts[0]?.nome).toBe("João Silva");
    expect(contacts[1]?.nome).toBe("Maria Santos");
  });

  it("deve atualizar um contato existente", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);
    
    const contact = await useCase.execute("João Silva", "(11) 91234-5678");
    
    const updatedContact = new Contact(
      contact.id,
      "João Silva Junior",
      "(11) 98765-4321"
    );
    
    const result = await repo.update(contact.id!, updatedContact);
    
    expect(result.nome).toBe("João Silva Junior");
    expect(result.telefone).toBe("(11) 98765-4321");
    
    const allContacts = await repo.findAll();
    expect(allContacts[0]?.nome).toBe("João Silva Junior");
  });

  it("deve deletar um contato existente", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);
    
    const contact = await useCase.execute("João Silva", "(11) 91234-5678");
    expect(repo.contacts.length).toBe(1);
    
    await repo.delete(contact.id!);
    
    const contacts = await repo.findAll();
    expect(contacts).toHaveLength(0);
  });

  it("deve manter outros contatos ao deletar um contato específico", async () => {
    const repo = new FakeContactRepo();
    const useCase = new CreateContact(repo);
    
    const contact1 = await useCase.execute("João Silva", "(11) 91234-5678");
    const contact2 = await useCase.execute("Maria Santos", "(11) 98765-4321");
    expect(repo.contacts.length).toBe(2);
    
    await repo.delete(contact1.id!);
    
    const contacts = await repo.findAll();
    expect(contacts).toHaveLength(1);
    expect(contacts[0]?.nome).toBe("Maria Santos");
  });
});
