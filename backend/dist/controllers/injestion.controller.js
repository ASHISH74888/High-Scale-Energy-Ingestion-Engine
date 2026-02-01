import meterStream from "../services/meterStream.service.js";
import vehicleStream from "../services/vehicleStream.service.js";
import { meterTeleHistory, meterLiveState } from "../validations/meterSteam.validator.js";
import { vehicleTeleHistory, vehicleLiveState, } from "../validations/vehicleSteam.validator.js";
import { success } from "zod";
import { Result } from "pg";
const telemetryInjestion = async (req, res) => {
    try {
        const { type, payload } = req.body;
        if (type === "METER") {
            //Meter telemetry validation
            const meterValidation = meterTeleHistory.safeParse(payload);
            if (!meterValidation.success) {
                return res.status(400).json({
                    success: false,
                    errors: meterValidation.error,
                });
            }
            const meterTelemetry = await meterStream(payload);
            console.log("The METER Telemetry : ", meterTelemetry);
        }
        else {
            //Vehicle telemetry validation
            const vehicleValidation = vehicleTeleHistory.safeParse(payload);
            if (!vehicleValidation.success) {
                return res.status(400).json({
                    success: false,
                    errors: vehicleValidation.error,
                });
            }
            const vehicleTelemtry = await vehicleStream(payload);
        }
    }
    catch (error) {
        console.error("Error: ", error);
    }
};
export default telemetryInjestion;
//# sourceMappingURL=injestion.controller.js.map