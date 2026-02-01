import { z } from "zod";
export declare const vehicleTeleHistory: z.ZodObject<{
    vehicleId: z.ZodString;
    kwhDeliveredDc: z.ZodFloat64;
    soc: z.ZodNumber;
    batterTemp: z.ZodNumber;
}, z.core.$strip>;
export declare const vehicleLiveState: z.ZodObject<{
    vehicleId: z.ZodString;
    soc: z.ZodNumber;
    batterTemp: z.ZodNumber;
}, z.core.$strip>;
//# sourceMappingURL=vehicleSteam.validator.d.ts.map