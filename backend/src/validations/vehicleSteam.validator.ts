import { z } from "zod";

export const vehicleTeleHistory = z.object({
  vehicleId: z.string(),
  kwhDeliveredDc: z.number().positive(),
  soc: z.number().min(0).max(100),
  batteryTemp: z.number().min(5, "Temperature should be greater than 5"),
  timestamp: z.coerce.date(),
});

export const vehicleLiveState = z.object({
  vehicleId: z.string(),
  soc: z.number().min(0).max(100),
  batteryTemp: z.number().min(5),
});
