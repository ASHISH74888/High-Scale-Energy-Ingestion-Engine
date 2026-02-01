import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

const performanceAnalytics = async (req: Request, res: Response) => {
  try {
    const vehicleIdParam = req.params.id;

    if (typeof vehicleIdParam !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid vehicleId",
      });
    }

    const vehicleId = vehicleIdParam;

    // calculte time as last 24HRS
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);

    //aggregate vehicle analytics
    const vehicleAgg = await prisma.vehicleTelemetryHistory.aggregate({
      where: {
        vehicleId,
        timestamp: {
          gte: last24h,
        },
      },
      _sum: {
        kwhDeliveredDc: true,
      },
      _avg: {
        batteryTemp: true,
      },
    });

    //Meter analytics calculation
    const meterAgg = await prisma.meterTelemetryHistory.aggregate({
      where: {
        timestamp: {
          gte: last24h,
        },
      },
      _sum: {
        kwhConsumedAc: true,
      },
    });

    const totalDc = vehicleAgg._sum.kwhDeliveredDc ?? 0;
    const totalAc = meterAgg._sum.kwhConsumedAc ?? 0;

    const efficiency = totalAc > 0 ? Number((totalDc / totalAc).toFixed(2)) : 0;

    return res.json({
      vehicleId,
      window: "last_24_hours",
      totalAc,
      totalDc,
      efficiency,
      avgBatteryTemp: vehicleAgg._avg.batteryTemp,
    });
  } catch (error) {
    console.error("Performance analytics error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch performance analytics",
    });
  }
};

export default performanceAnalytics;
