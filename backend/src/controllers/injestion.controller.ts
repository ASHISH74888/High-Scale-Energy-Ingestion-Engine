import type { Request, Response } from "express";
import meterStream from "../services/meterStream.service.js";
import vehicleStream from "../services/vehicleStream.service.js";
import { meterTeleHistory } from "../validations/meterSteam.validator.js";
import { vehicleTeleHistory } from "../validations/vehicleSteam.validator.js";

const telemetryInjestion = async (req: Request, res: Response) => {
  try {
    //convert req body into array of objects
    const telemetryArray = Array.isArray(req.body) ? req.body : [req.body];

    const results: any[] = [];
    const errors: any[] = [];

    for (const item of telemetryArray) {
      if ("meterId" in item) {
        const validation = meterTeleHistory.safeParse(item);

        if (!validation.success) {
          errors.push({
            type: "METER",
            error: validation.error,
          });
          continue;
        }

        const result = await meterStream(item);
        results.push({ type: "METER", result });
      } else if ("vehicleId" in item) {
        const validation = vehicleTeleHistory.safeParse(item);

        if (!validation.success) {
          errors.push({
            type: "VEHICLE",
            error: validation.error,
          });
          continue;
        }

        const result = await vehicleStream(item);
        results.push({ type: "VEHICLE", result });
      } else {
        errors.push({
          error: "Unknown telemetry payload shape",
          payload: item,
        });
      }
    }

    return res.status(errors.length ? 207 : 200).json({
      success: errors.length === 0,
      processed: results.length,
      failed: errors.length,
      results,
      errors,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export default telemetryInjestion;
