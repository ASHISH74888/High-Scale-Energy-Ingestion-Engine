import { z } from "zod";
export const meterTeleHistory = z.object({
    meterId: z.string(),
    kwhConsumedAc: z.float64(),
    voltage: z.float64().min(2, "Minimum value greater then 2").max(100),
});
export const meterLiveState = z.object({
    meterId: z.string(),
    voltage: z.number().min(2).max(100),
});
//# sourceMappingURL=meterSteam.validator.js.map