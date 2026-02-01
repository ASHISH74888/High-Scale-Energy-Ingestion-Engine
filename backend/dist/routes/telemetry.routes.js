// import express from "express";
import { Router } from "express";
import telemetryInjestion from "../controllers/injestion.controller.js";
const router = Router();
router.post("/", telemetryInjestion);
export default router;
//# sourceMappingURL=telemetry.routes.js.map