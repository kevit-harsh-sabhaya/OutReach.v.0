import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(__dirname, "../frontend");

app.use(express.static(frontendDir));

app.get("/", (_request, response) => {
  response.sendFile(path.join(frontendDir, "html/login.html"));
});

app.get("/login", (_request, response) => {
  response.sendFile(path.join(frontendDir, "html/login.html"));
});

app.post("/login", (_request, response) => {
  response.sendFile(path.join(frontendDir, "html/login.html"));
});

app.get("/dashboard", (_request, response) => {
  response.sendFile(path.join(frontendDir, "html/dashboard.html"));
});

app.get("/contacts", (_request, response) => {
  response.sendFile(path.join(frontendDir, "html/contact/contacts-main.html"));
});

export default app;