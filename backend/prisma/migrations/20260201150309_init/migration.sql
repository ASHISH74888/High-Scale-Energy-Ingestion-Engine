-- CreateTable
CREATE TABLE "VehicleTelemetryHistory" (
    "id" SERIAL NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "kwhDeliveredDc" DOUBLE PRECISION NOT NULL,
    "soc" INTEGER NOT NULL,
    "batteryTemp" DOUBLE PRECISION NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VehicleTelemetryHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MeterTelemetryHistory" (
    "id" SERIAL NOT NULL,
    "meterId" TEXT NOT NULL,
    "kwhConsumedAc" DOUBLE PRECISION NOT NULL,
    "voltage" DOUBLE PRECISION NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MeterTelemetryHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VehicleLiveState" (
    "vehicleId" TEXT NOT NULL,
    "soc" INTEGER NOT NULL,
    "batteryTemp" DOUBLE PRECISION NOT NULL,
    "lastUpdated" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VehicleLiveState_pkey" PRIMARY KEY ("vehicleId")
);

-- CreateTable
CREATE TABLE "MeterLiveState" (
    "meterId" TEXT NOT NULL,
    "voltage" DOUBLE PRECISION NOT NULL,
    "lastUpdated" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MeterLiveState_pkey" PRIMARY KEY ("meterId")
);

-- CreateIndex
CREATE INDEX "VehicleTelemetryHistory_vehicleId_timestamp_idx" ON "VehicleTelemetryHistory"("vehicleId", "timestamp");

-- CreateIndex
CREATE INDEX "MeterTelemetryHistory_meterId_timestamp_idx" ON "MeterTelemetryHistory"("meterId", "timestamp");
