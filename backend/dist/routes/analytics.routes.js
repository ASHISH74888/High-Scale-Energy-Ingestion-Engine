import express from "express";
import performanceAnalytics from "../controllers/analytics.controller.js";
const router = express.Router();
router.get("/performance/:id", performanceAnalytics);
export default router;
//# sourceMappingURL=analytics.routes.js.map