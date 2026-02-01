const vehicleTelemetry = {
    vehicleId: "VEH1",
    soc: 10,
    kwhDeliveredDC: 3,
    batteryTemp: "40C",
    timestamp: Date.now(),
};

const meterTelemetry = {
    meterId: "MTR1",
    voltage: 0,
    current: 0,
    powerKW: 0,
    energyKWh: 0,
    timestamp: Date.now(),
};

setInterval(() => {
    vehicleTelemetry.timestamp = Date.now();
    console.log("Vehicle Telemetry:", vehicleTelemetry);
}, 100);

setInterval(() => {
    meterTelemetry.voltage = +(220 + Math.random() * 10).toFixed(2);   
    meterTelemetry.current = +(5 + Math.random() * 10).toFixed(2);     
    meterTelemetry.powerKW = +(
        (meterTelemetry.voltage * meterTelemetry.current) / 1000
    ).toFixed(2);
    meterTelemetry.energyKWh = +(
        meterTelemetry.energyKWh + meterTelemetry.powerKW * (30 / 3600)
    ).toFixed(3);
    meterTelemetry.timestamp = Date.now();

    console.log("Meter Telemetry:", meterTelemetry);
}, 30_000);
