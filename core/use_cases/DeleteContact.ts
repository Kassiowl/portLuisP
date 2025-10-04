import type { IContactRepository } from "../repositories/IContactRepository.js";

export class DeleteContact {
  constructor(private repo: IContactRepository) {}

  async execute(id: number): Promise<void> {
    return await this.repo.delete(id);
  }
}
