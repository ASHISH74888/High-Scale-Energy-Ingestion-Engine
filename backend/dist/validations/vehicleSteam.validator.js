import { z } from "zod";
export const vehicleTeleHistory = z.object({
    vehicleId: z.string(),
    kwhDeliveredDc: z.float64(),
    soc: z.number().min(5).max(100),
    batterTemp: z.number().min(5, "Temperature should be greater then 5"),
});
export const vehicleLiveState = z.object({
    vehicleId: z.string(),
    soc: z.number(),
    batterTemp: z.number().min(5, "Temperature should be greater then 5"),
});
//# sourceMappingURL=vehicleSteam.validator.js.map