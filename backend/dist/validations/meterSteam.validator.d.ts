import { z } from "zod";
export declare const meterTeleHistory: z.ZodObject<{
    meterId: z.ZodString;
    kwhConsumedAc: z.ZodFloat64;
    voltage: z.ZodFloat64;
}, z.core.$strip>;
export declare const meterLiveState: z.ZodObject<{
    meterId: z.ZodString;
    voltage: z.ZodNumber;
}, z.core.$strip>;
//# sourceMappingURL=meterSteam.validator.d.ts.map