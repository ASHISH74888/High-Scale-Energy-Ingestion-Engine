import type { Request, Response } from "express";
declare const telemetryInjestion: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export default telemetryInjestion;
//# sourceMappingURL=injestion.controller.d.ts.map