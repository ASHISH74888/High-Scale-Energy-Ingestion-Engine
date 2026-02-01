import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model VehicleTelemetryHistory
 *
 */
export type VehicleTelemetryHistoryModel = runtime.Types.Result.DefaultSelection<Prisma.$VehicleTelemetryHistoryPayload>;
export type AggregateVehicleTelemetryHistory = {
    _count: VehicleTelemetryHistoryCountAggregateOutputType | null;
    _avg: VehicleTelemetryHistoryAvgAggregateOutputType | null;
    _sum: VehicleTelemetryHistorySumAggregateOutputType | null;
    _min: VehicleTelemetryHistoryMinAggregateOutputType | null;
    _max: VehicleTelemetryHistoryMaxAggregateOutputType | null;
};
export type VehicleTelemetryHistoryAvgAggregateOutputType = {
    id: number | null;
    kwhDeliveredDc: number | null;
    soc: number | null;
    batteryTemp: number | null;
};
export type VehicleTelemetryHistorySumAggregateOutputType = {
    id: bigint | null;
    kwhDeliveredDc: number | null;
    soc: number | null;
    batteryTemp: number | null;
};
export type VehicleTelemetryHistoryMinAggregateOutputType = {
    id: bigint | null;
    vehicleId: string | null;
    kwhDeliveredDc: number | null;
    soc: number | null;
    batteryTemp: number | null;
    timestamp: Date | null;
};
export type VehicleTelemetryHistoryMaxAggregateOutputType = {
    id: bigint | null;
    vehicleId: string | null;
    kwhDeliveredDc: number | null;
    soc: number | null;
    batteryTemp: number | null;
    timestamp: Date | null;
};
export type VehicleTelemetryHistoryCountAggregateOutputType = {
    id: number;
    vehicleId: number;
    kwhDeliveredDc: number;
    soc: number;
    batteryTemp: number;
    timestamp: number;
    _all: number;
};
export type VehicleTelemetryHistoryAvgAggregateInputType = {
    id?: true;
    kwhDeliveredDc?: true;
    soc?: true;
    batteryTemp?: true;
};
export type VehicleTelemetryHistorySumAggregateInputType = {
    id?: true;
    kwhDeliveredDc?: true;
    soc?: true;
    batteryTemp?: true;
};
export type VehicleTelemetryHistoryMinAggregateInputType = {
    id?: true;
    vehicleId?: true;
    kwhDeliveredDc?: true;
    soc?: true;
    batteryTemp?: true;
    timestamp?: true;
};
export type VehicleTelemetryHistoryMaxAggregateInputType = {
    id?: true;
    vehicleId?: true;
    kwhDeliveredDc?: true;
    soc?: true;
    batteryTemp?: true;
    timestamp?: true;
};
export type VehicleTelemetryHistoryCountAggregateInputType = {
    id?: true;
    vehicleId?: true;
    kwhDeliveredDc?: true;
    soc?: true;
    batteryTemp?: true;
    timestamp?: true;
    _all?: true;
};
export type VehicleTelemetryHistoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which VehicleTelemetryHistory to aggregate.
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleTelemetryHistories to fetch.
     */
    orderBy?: Prisma.VehicleTelemetryHistoryOrderByWithRelationInput | Prisma.VehicleTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleTelemetryHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned VehicleTelemetryHistories
    **/
    _count?: true | VehicleTelemetryHistoryCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: VehicleTelemetryHistoryAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: VehicleTelemetryHistorySumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: VehicleTelemetryHistoryMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: VehicleTelemetryHistoryMaxAggregateInputType;
};
export type GetVehicleTelemetryHistoryAggregateType<T extends VehicleTelemetryHistoryAggregateArgs> = {
    [P in keyof T & keyof AggregateVehicleTelemetryHistory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVehicleTelemetryHistory[P]> : Prisma.GetScalarType<T[P], AggregateVehicleTelemetryHistory[P]>;
};
export type VehicleTelemetryHistoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    orderBy?: Prisma.VehicleTelemetryHistoryOrderByWithAggregationInput | Prisma.VehicleTelemetryHistoryOrderByWithAggregationInput[];
    by: Prisma.VehicleTelemetryHistoryScalarFieldEnum[] | Prisma.VehicleTelemetryHistoryScalarFieldEnum;
    having?: Prisma.VehicleTelemetryHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VehicleTelemetryHistoryCountAggregateInputType | true;
    _avg?: VehicleTelemetryHistoryAvgAggregateInputType;
    _sum?: VehicleTelemetryHistorySumAggregateInputType;
    _min?: VehicleTelemetryHistoryMinAggregateInputType;
    _max?: VehicleTelemetryHistoryMaxAggregateInputType;
};
export type VehicleTelemetryHistoryGroupByOutputType = {
    id: bigint;
    vehicleId: string;
    kwhDeliveredDc: number;
    soc: number;
    batteryTemp: number;
    timestamp: Date;
    _count: VehicleTelemetryHistoryCountAggregateOutputType | null;
    _avg: VehicleTelemetryHistoryAvgAggregateOutputType | null;
    _sum: VehicleTelemetryHistorySumAggregateOutputType | null;
    _min: VehicleTelemetryHistoryMinAggregateOutputType | null;
    _max: VehicleTelemetryHistoryMaxAggregateOutputType | null;
};
type GetVehicleTelemetryHistoryGroupByPayload<T extends VehicleTelemetryHistoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VehicleTelemetryHistoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VehicleTelemetryHistoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VehicleTelemetryHistoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VehicleTelemetryHistoryGroupByOutputType[P]>;
}>>;
export type VehicleTelemetryHistoryWhereInput = {
    AND?: Prisma.VehicleTelemetryHistoryWhereInput | Prisma.VehicleTelemetryHistoryWhereInput[];
    OR?: Prisma.VehicleTelemetryHistoryWhereInput[];
    NOT?: Prisma.VehicleTelemetryHistoryWhereInput | Prisma.VehicleTelemetryHistoryWhereInput[];
    id?: Prisma.BigIntFilter<"VehicleTelemetryHistory"> | bigint | number;
    vehicleId?: Prisma.StringFilter<"VehicleTelemetryHistory"> | string;
    kwhDeliveredDc?: Prisma.FloatFilter<"VehicleTelemetryHistory"> | number;
    soc?: Prisma.IntFilter<"VehicleTelemetryHistory"> | number;
    batteryTemp?: Prisma.FloatFilter<"VehicleTelemetryHistory"> | number;
    timestamp?: Prisma.DateTimeFilter<"VehicleTelemetryHistory"> | Date | string;
};
export type VehicleTelemetryHistoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type VehicleTelemetryHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.VehicleTelemetryHistoryWhereInput | Prisma.VehicleTelemetryHistoryWhereInput[];
    OR?: Prisma.VehicleTelemetryHistoryWhereInput[];
    NOT?: Prisma.VehicleTelemetryHistoryWhereInput | Prisma.VehicleTelemetryHistoryWhereInput[];
    vehicleId?: Prisma.StringFilter<"VehicleTelemetryHistory"> | string;
    kwhDeliveredDc?: Prisma.FloatFilter<"VehicleTelemetryHistory"> | number;
    soc?: Prisma.IntFilter<"VehicleTelemetryHistory"> | number;
    batteryTemp?: Prisma.FloatFilter<"VehicleTelemetryHistory"> | number;
    timestamp?: Prisma.DateTimeFilter<"VehicleTelemetryHistory"> | Date | string;
}, "id">;
export type VehicleTelemetryHistoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
    _count?: Prisma.VehicleTelemetryHistoryCountOrderByAggregateInput;
    _avg?: Prisma.VehicleTelemetryHistoryAvgOrderByAggregateInput;
    _max?: Prisma.VehicleTelemetryHistoryMaxOrderByAggregateInput;
    _min?: Prisma.VehicleTelemetryHistoryMinOrderByAggregateInput;
    _sum?: Prisma.VehicleTelemetryHistorySumOrderByAggregateInput;
};
export type VehicleTelemetryHistoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.VehicleTelemetryHistoryScalarWhereWithAggregatesInput | Prisma.VehicleTelemetryHistoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.VehicleTelemetryHistoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VehicleTelemetryHistoryScalarWhereWithAggregatesInput | Prisma.VehicleTelemetryHistoryScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"VehicleTelemetryHistory"> | bigint | number;
    vehicleId?: Prisma.StringWithAggregatesFilter<"VehicleTelemetryHistory"> | string;
    kwhDeliveredDc?: Prisma.FloatWithAggregatesFilter<"VehicleTelemetryHistory"> | number;
    soc?: Prisma.IntWithAggregatesFilter<"VehicleTelemetryHistory"> | number;
    batteryTemp?: Prisma.FloatWithAggregatesFilter<"VehicleTelemetryHistory"> | number;
    timestamp?: Prisma.DateTimeWithAggregatesFilter<"VehicleTelemetryHistory"> | Date | string;
};
export type VehicleTelemetryHistoryCreateInput = {
    id?: bigint | number;
    vehicleId: string;
    kwhDeliveredDc: number;
    soc: number;
    batteryTemp: number;
    timestamp: Date | string;
};
export type VehicleTelemetryHistoryUncheckedCreateInput = {
    id?: bigint | number;
    vehicleId: string;
    kwhDeliveredDc: number;
    soc: number;
    batteryTemp: number;
    timestamp: Date | string;
};
export type VehicleTelemetryHistoryUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhDeliveredDc?: Prisma.FloatFieldUpdateOperationsInput | number;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleTelemetryHistoryUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhDeliveredDc?: Prisma.FloatFieldUpdateOperationsInput | number;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleTelemetryHistoryCreateManyInput = {
    id?: bigint | number;
    vehicleId: string;
    kwhDeliveredDc: number;
    soc: number;
    batteryTemp: number;
    timestamp: Date | string;
};
export type VehicleTelemetryHistoryUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhDeliveredDc?: Prisma.FloatFieldUpdateOperationsInput | number;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleTelemetryHistoryUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhDeliveredDc?: Prisma.FloatFieldUpdateOperationsInput | number;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleTelemetryHistoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type VehicleTelemetryHistoryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
};
export type VehicleTelemetryHistoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type VehicleTelemetryHistoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    vehicleId?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type VehicleTelemetryHistorySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    kwhDeliveredDc?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
};
export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type VehicleTelemetryHistorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    kwhDeliveredDc?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    timestamp?: boolean;
}, ExtArgs["result"]["vehicleTelemetryHistory"]>;
export type VehicleTelemetryHistorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    kwhDeliveredDc?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    timestamp?: boolean;
}, ExtArgs["result"]["vehicleTelemetryHistory"]>;
export type VehicleTelemetryHistorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    vehicleId?: boolean;
    kwhDeliveredDc?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    timestamp?: boolean;
}, ExtArgs["result"]["vehicleTelemetryHistory"]>;
export type VehicleTelemetryHistorySelectScalar = {
    id?: boolean;
    vehicleId?: boolean;
    kwhDeliveredDc?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    timestamp?: boolean;
};
export type VehicleTelemetryHistoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "vehicleId" | "kwhDeliveredDc" | "soc" | "batteryTemp" | "timestamp", ExtArgs["result"]["vehicleTelemetryHistory"]>;
export type $VehicleTelemetryHistoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "VehicleTelemetryHistory";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        vehicleId: string;
        kwhDeliveredDc: number;
        soc: number;
        batteryTemp: number;
        timestamp: Date;
    }, ExtArgs["result"]["vehicleTelemetryHistory"]>;
    composites: {};
};
export type VehicleTelemetryHistoryGetPayload<S extends boolean | null | undefined | VehicleTelemetryHistoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload, S>;
export type VehicleTelemetryHistoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VehicleTelemetryHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VehicleTelemetryHistoryCountAggregateInputType | true;
};
export interface VehicleTelemetryHistoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['VehicleTelemetryHistory'];
        meta: {
            name: 'VehicleTelemetryHistory';
        };
    };
    /**
     * Find zero or one VehicleTelemetryHistory that matches the filter.
     * @param {VehicleTelemetryHistoryFindUniqueArgs} args - Arguments to find a VehicleTelemetryHistory
     * @example
     * // Get one VehicleTelemetryHistory
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VehicleTelemetryHistoryFindUniqueArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one VehicleTelemetryHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VehicleTelemetryHistoryFindUniqueOrThrowArgs} args - Arguments to find a VehicleTelemetryHistory
     * @example
     * // Get one VehicleTelemetryHistory
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VehicleTelemetryHistoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first VehicleTelemetryHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryFindFirstArgs} args - Arguments to find a VehicleTelemetryHistory
     * @example
     * // Get one VehicleTelemetryHistory
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VehicleTelemetryHistoryFindFirstArgs>(args?: Prisma.SelectSubset<T, VehicleTelemetryHistoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first VehicleTelemetryHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryFindFirstOrThrowArgs} args - Arguments to find a VehicleTelemetryHistory
     * @example
     * // Get one VehicleTelemetryHistory
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VehicleTelemetryHistoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VehicleTelemetryHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more VehicleTelemetryHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VehicleTelemetryHistories
     * const vehicleTelemetryHistories = await prisma.vehicleTelemetryHistory.findMany()
     *
     * // Get first 10 VehicleTelemetryHistories
     * const vehicleTelemetryHistories = await prisma.vehicleTelemetryHistory.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const vehicleTelemetryHistoryWithIdOnly = await prisma.vehicleTelemetryHistory.findMany({ select: { id: true } })
     *
     */
    findMany<T extends VehicleTelemetryHistoryFindManyArgs>(args?: Prisma.SelectSubset<T, VehicleTelemetryHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a VehicleTelemetryHistory.
     * @param {VehicleTelemetryHistoryCreateArgs} args - Arguments to create a VehicleTelemetryHistory.
     * @example
     * // Create one VehicleTelemetryHistory
     * const VehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.create({
     *   data: {
     *     // ... data to create a VehicleTelemetryHistory
     *   }
     * })
     *
     */
    create<T extends VehicleTelemetryHistoryCreateArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryCreateArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many VehicleTelemetryHistories.
     * @param {VehicleTelemetryHistoryCreateManyArgs} args - Arguments to create many VehicleTelemetryHistories.
     * @example
     * // Create many VehicleTelemetryHistories
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends VehicleTelemetryHistoryCreateManyArgs>(args?: Prisma.SelectSubset<T, VehicleTelemetryHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many VehicleTelemetryHistories and returns the data saved in the database.
     * @param {VehicleTelemetryHistoryCreateManyAndReturnArgs} args - Arguments to create many VehicleTelemetryHistories.
     * @example
     * // Create many VehicleTelemetryHistories
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many VehicleTelemetryHistories and only return the `id`
     * const vehicleTelemetryHistoryWithIdOnly = await prisma.vehicleTelemetryHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends VehicleTelemetryHistoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VehicleTelemetryHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a VehicleTelemetryHistory.
     * @param {VehicleTelemetryHistoryDeleteArgs} args - Arguments to delete one VehicleTelemetryHistory.
     * @example
     * // Delete one VehicleTelemetryHistory
     * const VehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.delete({
     *   where: {
     *     // ... filter to delete one VehicleTelemetryHistory
     *   }
     * })
     *
     */
    delete<T extends VehicleTelemetryHistoryDeleteArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryDeleteArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one VehicleTelemetryHistory.
     * @param {VehicleTelemetryHistoryUpdateArgs} args - Arguments to update one VehicleTelemetryHistory.
     * @example
     * // Update one VehicleTelemetryHistory
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends VehicleTelemetryHistoryUpdateArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryUpdateArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more VehicleTelemetryHistories.
     * @param {VehicleTelemetryHistoryDeleteManyArgs} args - Arguments to filter VehicleTelemetryHistories to delete.
     * @example
     * // Delete a few VehicleTelemetryHistories
     * const { count } = await prisma.vehicleTelemetryHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends VehicleTelemetryHistoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, VehicleTelemetryHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more VehicleTelemetryHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VehicleTelemetryHistories
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends VehicleTelemetryHistoryUpdateManyArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more VehicleTelemetryHistories and returns the data updated in the database.
     * @param {VehicleTelemetryHistoryUpdateManyAndReturnArgs} args - Arguments to update many VehicleTelemetryHistories.
     * @example
     * // Update many VehicleTelemetryHistories
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more VehicleTelemetryHistories and only return the `id`
     * const vehicleTelemetryHistoryWithIdOnly = await prisma.vehicleTelemetryHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends VehicleTelemetryHistoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one VehicleTelemetryHistory.
     * @param {VehicleTelemetryHistoryUpsertArgs} args - Arguments to update or create a VehicleTelemetryHistory.
     * @example
     * // Update or create a VehicleTelemetryHistory
     * const vehicleTelemetryHistory = await prisma.vehicleTelemetryHistory.upsert({
     *   create: {
     *     // ... data to create a VehicleTelemetryHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VehicleTelemetryHistory we want to update
     *   }
     * })
     */
    upsert<T extends VehicleTelemetryHistoryUpsertArgs>(args: Prisma.SelectSubset<T, VehicleTelemetryHistoryUpsertArgs<ExtArgs>>): Prisma.Prisma__VehicleTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$VehicleTelemetryHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of VehicleTelemetryHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryCountArgs} args - Arguments to filter VehicleTelemetryHistories to count.
     * @example
     * // Count the number of VehicleTelemetryHistories
     * const count = await prisma.vehicleTelemetryHistory.count({
     *   where: {
     *     // ... the filter for the VehicleTelemetryHistories we want to count
     *   }
     * })
    **/
    count<T extends VehicleTelemetryHistoryCountArgs>(args?: Prisma.Subset<T, VehicleTelemetryHistoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VehicleTelemetryHistoryCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a VehicleTelemetryHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VehicleTelemetryHistoryAggregateArgs>(args: Prisma.Subset<T, VehicleTelemetryHistoryAggregateArgs>): Prisma.PrismaPromise<GetVehicleTelemetryHistoryAggregateType<T>>;
    /**
     * Group by VehicleTelemetryHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleTelemetryHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends VehicleTelemetryHistoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VehicleTelemetryHistoryGroupByArgs['orderBy'];
    } : {
        orderBy?: VehicleTelemetryHistoryGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VehicleTelemetryHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVehicleTelemetryHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the VehicleTelemetryHistory model
     */
    readonly fields: VehicleTelemetryHistoryFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for VehicleTelemetryHistory.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__VehicleTelemetryHistoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the VehicleTelemetryHistory model
 */
export interface VehicleTelemetryHistoryFieldRefs {
    readonly id: Prisma.FieldRef<"VehicleTelemetryHistory", 'BigInt'>;
    readonly vehicleId: Prisma.FieldRef<"VehicleTelemetryHistory", 'String'>;
    readonly kwhDeliveredDc: Prisma.FieldRef<"VehicleTelemetryHistory", 'Float'>;
    readonly soc: Prisma.FieldRef<"VehicleTelemetryHistory", 'Int'>;
    readonly batteryTemp: Prisma.FieldRef<"VehicleTelemetryHistory", 'Float'>;
    readonly timestamp: Prisma.FieldRef<"VehicleTelemetryHistory", 'DateTime'>;
}
/**
 * VehicleTelemetryHistory findUnique
 */
export type VehicleTelemetryHistoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleTelemetryHistory to fetch.
     */
    where: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
};
/**
 * VehicleTelemetryHistory findUniqueOrThrow
 */
export type VehicleTelemetryHistoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleTelemetryHistory to fetch.
     */
    where: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
};
/**
 * VehicleTelemetryHistory findFirst
 */
export type VehicleTelemetryHistoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleTelemetryHistory to fetch.
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleTelemetryHistories to fetch.
     */
    orderBy?: Prisma.VehicleTelemetryHistoryOrderByWithRelationInput | Prisma.VehicleTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for VehicleTelemetryHistories.
     */
    cursor?: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleTelemetryHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VehicleTelemetryHistories.
     */
    distinct?: Prisma.VehicleTelemetryHistoryScalarFieldEnum | Prisma.VehicleTelemetryHistoryScalarFieldEnum[];
};
/**
 * VehicleTelemetryHistory findFirstOrThrow
 */
export type VehicleTelemetryHistoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleTelemetryHistory to fetch.
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleTelemetryHistories to fetch.
     */
    orderBy?: Prisma.VehicleTelemetryHistoryOrderByWithRelationInput | Prisma.VehicleTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for VehicleTelemetryHistories.
     */
    cursor?: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleTelemetryHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VehicleTelemetryHistories.
     */
    distinct?: Prisma.VehicleTelemetryHistoryScalarFieldEnum | Prisma.VehicleTelemetryHistoryScalarFieldEnum[];
};
/**
 * VehicleTelemetryHistory findMany
 */
export type VehicleTelemetryHistoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleTelemetryHistories to fetch.
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleTelemetryHistories to fetch.
     */
    orderBy?: Prisma.VehicleTelemetryHistoryOrderByWithRelationInput | Prisma.VehicleTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing VehicleTelemetryHistories.
     */
    cursor?: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleTelemetryHistories.
     */
    skip?: number;
    distinct?: Prisma.VehicleTelemetryHistoryScalarFieldEnum | Prisma.VehicleTelemetryHistoryScalarFieldEnum[];
};
/**
 * VehicleTelemetryHistory create
 */
export type VehicleTelemetryHistoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data needed to create a VehicleTelemetryHistory.
     */
    data: Prisma.XOR<Prisma.VehicleTelemetryHistoryCreateInput, Prisma.VehicleTelemetryHistoryUncheckedCreateInput>;
};
/**
 * VehicleTelemetryHistory createMany
 */
export type VehicleTelemetryHistoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many VehicleTelemetryHistories.
     */
    data: Prisma.VehicleTelemetryHistoryCreateManyInput | Prisma.VehicleTelemetryHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * VehicleTelemetryHistory createManyAndReturn
 */
export type VehicleTelemetryHistoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data used to create many VehicleTelemetryHistories.
     */
    data: Prisma.VehicleTelemetryHistoryCreateManyInput | Prisma.VehicleTelemetryHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * VehicleTelemetryHistory update
 */
export type VehicleTelemetryHistoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data needed to update a VehicleTelemetryHistory.
     */
    data: Prisma.XOR<Prisma.VehicleTelemetryHistoryUpdateInput, Prisma.VehicleTelemetryHistoryUncheckedUpdateInput>;
    /**
     * Choose, which VehicleTelemetryHistory to update.
     */
    where: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
};
/**
 * VehicleTelemetryHistory updateMany
 */
export type VehicleTelemetryHistoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update VehicleTelemetryHistories.
     */
    data: Prisma.XOR<Prisma.VehicleTelemetryHistoryUpdateManyMutationInput, Prisma.VehicleTelemetryHistoryUncheckedUpdateManyInput>;
    /**
     * Filter which VehicleTelemetryHistories to update
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * Limit how many VehicleTelemetryHistories to update.
     */
    limit?: number;
};
/**
 * VehicleTelemetryHistory updateManyAndReturn
 */
export type VehicleTelemetryHistoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data used to update VehicleTelemetryHistories.
     */
    data: Prisma.XOR<Prisma.VehicleTelemetryHistoryUpdateManyMutationInput, Prisma.VehicleTelemetryHistoryUncheckedUpdateManyInput>;
    /**
     * Filter which VehicleTelemetryHistories to update
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * Limit how many VehicleTelemetryHistories to update.
     */
    limit?: number;
};
/**
 * VehicleTelemetryHistory upsert
 */
export type VehicleTelemetryHistoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The filter to search for the VehicleTelemetryHistory to update in case it exists.
     */
    where: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
    /**
     * In case the VehicleTelemetryHistory found by the `where` argument doesn't exist, create a new VehicleTelemetryHistory with this data.
     */
    create: Prisma.XOR<Prisma.VehicleTelemetryHistoryCreateInput, Prisma.VehicleTelemetryHistoryUncheckedCreateInput>;
    /**
     * In case the VehicleTelemetryHistory was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.VehicleTelemetryHistoryUpdateInput, Prisma.VehicleTelemetryHistoryUncheckedUpdateInput>;
};
/**
 * VehicleTelemetryHistory delete
 */
export type VehicleTelemetryHistoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter which VehicleTelemetryHistory to delete.
     */
    where: Prisma.VehicleTelemetryHistoryWhereUniqueInput;
};
/**
 * VehicleTelemetryHistory deleteMany
 */
export type VehicleTelemetryHistoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which VehicleTelemetryHistories to delete
     */
    where?: Prisma.VehicleTelemetryHistoryWhereInput;
    /**
     * Limit how many VehicleTelemetryHistories to delete.
     */
    limit?: number;
};
/**
 * VehicleTelemetryHistory without action
 */
export type VehicleTelemetryHistoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleTelemetryHistory
     */
    select?: Prisma.VehicleTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleTelemetryHistory
     */
    omit?: Prisma.VehicleTelemetryHistoryOmit<ExtArgs> | null;
};
export {};
//# sourceMappingURL=VehicleTelemetryHistory.d.ts.map