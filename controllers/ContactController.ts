import type { Request, Response } from "express";
import type { IContactRepository } from "../core/repositories/IContactRepository.js";
import { CreateContact } from "../core/use_cases/CreateContact.js";
import { ListContacts } from "../core/use_cases/ListContacts.js";
import { UpdateContact } from "../core/use_cases/UpdateContact.js";
import { DeleteContact } from "../core/use_cases/DeleteContact.js";

export class ContactController {
  constructor(private repo: IContactRepository) {}

  create = async (req: Request, res: Response) => {
    try {
      const { nome, telefone } = req.body;
      console.log("req.body:", req.body);
      console.log("nome:", nome, "telefone:", telefone);
      const usecase = new CreateContact(this.repo);
      const contact = await usecase.execute(nome, telefone);
      return res.status(201).json(contact);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  };

  list = async (_req: Request, res: Response) => {
    const usecase = new ListContacts(this.repo);
    const contacts = await usecase.execute();
    return res.status(200).json(contacts);
  };

  update = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const { nome, telefone } = req.body;
      const usecase = new UpdateContact(this.repo);
      const contact = await usecase.execute(id, nome, telefone);
      return res.status(200).json(contact);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const usecase = new DeleteContact(this.repo);
      await usecase.execute(id);
      return res.status(204).send();
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  };
}
