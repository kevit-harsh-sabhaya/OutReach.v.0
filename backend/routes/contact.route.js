import express from "express";
import * as contactController from "../controllers/contact.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import requireRole from "../middleware/role.middleware.js";

const router = express.Router();

router.use(authenticate);

router.post(
    "/",
    requireRole("Admin", "Member"),
    contactController.create
);

router.get("/", contactController.list);

router.get("/:id", contactController.getOne);

router.put(
    "/:id",
    requireRole("Admin", "Member"),
    contactController.update
);

router.delete(
    "/:id",
    requireRole("Admin"),
    contactController.remove
);

export default router;