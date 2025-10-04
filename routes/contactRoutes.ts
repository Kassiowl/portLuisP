import { Router } from "express";
import { SqlContactController  } from "./contactRoutesSql.js";

const router = Router();

router.post("/contatos", SqlContactController.create);
router.get("/contatos", SqlContactController.list);
router.patch("/contatos/:id", SqlContactController.update);
router.delete("/contatos/:id", SqlContactController.delete);

export default router;
