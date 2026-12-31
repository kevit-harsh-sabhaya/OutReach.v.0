import express from "express";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./routes/auth.route.js";
import contactRoutes from "./routes/contact.route.js";
import workspaceRoutes from "./routes/workspace.route.js";
import campaignRoutes from "./routes/campaign.route.js";
import templateRoutes from "./routes/template.route.js";
import messageRoutes from "./routes/message.route.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/messages", messageRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "OutreachHub API is running"
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

export default app;