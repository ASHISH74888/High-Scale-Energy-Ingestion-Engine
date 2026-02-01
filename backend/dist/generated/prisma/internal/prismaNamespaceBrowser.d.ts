import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly VehicleTelemetryHistory: "VehicleTelemetryHistory";
    readonly MeterTelemetryHistory: "MeterTelemetryHistory";
    readonly VehicleLiveState: "VehicleLiveState";
    readonly MeterLiveState: "MeterLiveState";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const VehicleTelemetryHistoryScalarFieldEnum: {
    readonly id: "id";
    readonly vehicleId: "vehicleId";
    readonly kwhDeliveredDc: "kwhDeliveredDc";
    readonly soc: "soc";
    readonly batteryTemp: "batteryTemp";
    readonly timestamp: "timestamp";
};
export type VehicleTelemetryHistoryScalarFieldEnum = (typeof VehicleTelemetryHistoryScalarFieldEnum)[keyof typeof VehicleTelemetryHistoryScalarFieldEnum];
export declare const MeterTelemetryHistoryScalarFieldEnum: {
    readonly id: "id";
    readonly meterId: "meterId";
    readonly kwhConsumedAc: "kwhConsumedAc";
    readonly voltage: "voltage";
    readonly timestamp: "timestamp";
};
export type MeterTelemetryHistoryScalarFieldEnum = (typeof MeterTelemetryHistoryScalarFieldEnum)[keyof typeof MeterTelemetryHistoryScalarFieldEnum];
export declare const VehicleLiveStateScalarFieldEnum: {
    readonly vehicleId: "vehicleId";
    readonly soc: "soc";
    readonly batteryTemp: "batteryTemp";
    readonly lastUpdated: "lastUpdated";
};
export type VehicleLiveStateScalarFieldEnum = (typeof VehicleLiveStateScalarFieldEnum)[keyof typeof VehicleLiveStateScalarFieldEnum];
export declare const MeterLiveStateScalarFieldEnum: {
    readonly meterId: "meterId";
    readonly voltage: "voltage";
    readonly lastUpdated: "lastUpdated";
};
export type MeterLiveStateScalarFieldEnum = (typeof MeterLiveStateScalarFieldEnum)[keyof typeof MeterLiveStateScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map