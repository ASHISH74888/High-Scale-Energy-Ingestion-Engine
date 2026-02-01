import { prisma } from "../config/prisma.js";

const vehicleStream = async (data: any) => {
  try {
    const { vehicleId, soc, kwhDeliveredDc, batteryTemp, timestamp } = data;

    await prisma.vehicleTelemetryHistory.create({
      data: {
        vehicleId,
        soc,
        kwhDeliveredDc,
        batteryTemp,
        timestamp: new Date(timestamp),
      },
    });

    await prisma.vehicleLiveState.upsert({
      where: {
        vehicleId,
      },
      update: {
        soc,
        batteryTemp,
        lastUpdated: new Date(timestamp),
      },
      create: {
        vehicleId,
        soc,
        batteryTemp,
        lastUpdated: new Date(timestamp),
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Error in vehicleStream:", error);
    throw error;
  }
};

export default vehicleStream;
