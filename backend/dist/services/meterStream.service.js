import { prisma } from '../config/prisma.js';
const meterStream = async (data) => {
    try {
        const meterTele = await prisma.meterTelemetryHistory.create({ data });
    }
    catch (error) {
    }
};
export default meterStream;
//# sourceMappingURL=meterStream.service.js.map