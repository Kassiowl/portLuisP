import { ContactController } from "../controllers/ContactController.js";
import { MySQLContactRepository } from "../infrastructure/database/MySQLContactRepository.js";

export const SqlContactController = new ContactController(new MySQLContactRepository());