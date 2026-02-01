import express from "express";
import dotenv from "dotenv";
import telemetryRoutes from "./routes/telemetry.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
// import { PrismaClient } from "../src/generated/prisma/client.js";
dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;
//routes
app.use("/v1/telemetry", telemetryRoutes);
app.use("v1/analytics", analyticsRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on PORT:  ${PORT}`);
});
//# sourceMappingURL=index.js.map