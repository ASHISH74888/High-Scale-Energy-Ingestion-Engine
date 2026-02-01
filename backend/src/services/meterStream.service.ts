import { prisma } from "../config/prisma.js";

const meterStream = async (data: any) => {
  try {
    const {
      meterId,
      kwhConsumedAc,
      voltage,
      timestamp
    } = data;

    await prisma.meterTelemetryHistory.create({
      data: {
        meterId,
        kwhConsumedAc,
        voltage,
        timestamp: new Date(timestamp)
      }
    });

    await prisma.meterLiveState.upsert({
      where: {
        meterId
      },
      update: {
        voltage,
        lastUpdated: new Date(timestamp)
      },
      create: {
        meterId,
        voltage,
        lastUpdated: new Date(timestamp)
      }
    });

    return { success: true };

  } catch (error) {
    console.error("Error in meterStream:", error);
    throw error;
  }
};

export default meterStream;
