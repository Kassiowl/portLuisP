import express from "express";
import contactRoutes from "./routes/contactRoutes.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(contactRoutes);

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
