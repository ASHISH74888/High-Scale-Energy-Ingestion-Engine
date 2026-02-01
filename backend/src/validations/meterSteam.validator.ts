import { z } from "zod";

export const meterTeleHistory = z.object({
  meterId: z.string(),
  kwhConsumedAc: z.number().positive(),
  voltage: z.number().min(180, "Voltage too low").max(260, "Voltage too high"),
  timestamp: z.coerce.date(),
});

export const meterLiveState = z.object({
  meterId: z.string(),
  voltage: z.number().min(180).max(260),
});
