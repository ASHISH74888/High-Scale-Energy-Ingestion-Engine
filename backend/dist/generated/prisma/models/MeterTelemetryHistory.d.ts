import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model MeterTelemetryHistory
 *
 */
export type MeterTelemetryHistoryModel = runtime.Types.Result.DefaultSelection<Prisma.$MeterTelemetryHistoryPayload>;
export type AggregateMeterTelemetryHistory = {
    _count: MeterTelemetryHistoryCountAggregateOutputType | null;
    _avg: MeterTelemetryHistoryAvgAggregateOutputType | null;
    _sum: MeterTelemetryHistorySumAggregateOutputType | null;
    _min: MeterTelemetryHistoryMinAggregateOutputType | null;
    _max: MeterTelemetryHistoryMaxAggregateOutputType | null;
};
export type MeterTelemetryHistoryAvgAggregateOutputType = {
    id: number | null;
    kwhConsumedAc: number | null;
    voltage: number | null;
};
export type MeterTelemetryHistorySumAggregateOutputType = {
    id: bigint | null;
    kwhConsumedAc: number | null;
    voltage: number | null;
};
export type MeterTelemetryHistoryMinAggregateOutputType = {
    id: bigint | null;
    meterId: string | null;
    kwhConsumedAc: number | null;
    voltage: number | null;
    timestamp: Date | null;
};
export type MeterTelemetryHistoryMaxAggregateOutputType = {
    id: bigint | null;
    meterId: string | null;
    kwhConsumedAc: number | null;
    voltage: number | null;
    timestamp: Date | null;
};
export type MeterTelemetryHistoryCountAggregateOutputType = {
    id: number;
    meterId: number;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: number;
    _all: number;
};
export type MeterTelemetryHistoryAvgAggregateInputType = {
    id?: true;
    kwhConsumedAc?: true;
    voltage?: true;
};
export type MeterTelemetryHistorySumAggregateInputType = {
    id?: true;
    kwhConsumedAc?: true;
    voltage?: true;
};
export type MeterTelemetryHistoryMinAggregateInputType = {
    id?: true;
    meterId?: true;
    kwhConsumedAc?: true;
    voltage?: true;
    timestamp?: true;
};
export type MeterTelemetryHistoryMaxAggregateInputType = {
    id?: true;
    meterId?: true;
    kwhConsumedAc?: true;
    voltage?: true;
    timestamp?: true;
};
export type MeterTelemetryHistoryCountAggregateInputType = {
    id?: true;
    meterId?: true;
    kwhConsumedAc?: true;
    voltage?: true;
    timestamp?: true;
    _all?: true;
};
export type MeterTelemetryHistoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MeterTelemetryHistory to aggregate.
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterTelemetryHistories to fetch.
     */
    orderBy?: Prisma.MeterTelemetryHistoryOrderByWithRelationInput | Prisma.MeterTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MeterTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterTelemetryHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MeterTelemetryHistories
    **/
    _count?: true | MeterTelemetryHistoryCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MeterTelemetryHistoryAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MeterTelemetryHistorySumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MeterTelemetryHistoryMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MeterTelemetryHistoryMaxAggregateInputType;
};
export type GetMeterTelemetryHistoryAggregateType<T extends MeterTelemetryHistoryAggregateArgs> = {
    [P in keyof T & keyof AggregateMeterTelemetryHistory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMeterTelemetryHistory[P]> : Prisma.GetScalarType<T[P], AggregateMeterTelemetryHistory[P]>;
};
export type MeterTelemetryHistoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    orderBy?: Prisma.MeterTelemetryHistoryOrderByWithAggregationInput | Prisma.MeterTelemetryHistoryOrderByWithAggregationInput[];
    by: Prisma.MeterTelemetryHistoryScalarFieldEnum[] | Prisma.MeterTelemetryHistoryScalarFieldEnum;
    having?: Prisma.MeterTelemetryHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MeterTelemetryHistoryCountAggregateInputType | true;
    _avg?: MeterTelemetryHistoryAvgAggregateInputType;
    _sum?: MeterTelemetryHistorySumAggregateInputType;
    _min?: MeterTelemetryHistoryMinAggregateInputType;
    _max?: MeterTelemetryHistoryMaxAggregateInputType;
};
export type MeterTelemetryHistoryGroupByOutputType = {
    id: bigint;
    meterId: string;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: Date;
    _count: MeterTelemetryHistoryCountAggregateOutputType | null;
    _avg: MeterTelemetryHistoryAvgAggregateOutputType | null;
    _sum: MeterTelemetryHistorySumAggregateOutputType | null;
    _min: MeterTelemetryHistoryMinAggregateOutputType | null;
    _max: MeterTelemetryHistoryMaxAggregateOutputType | null;
};
type GetMeterTelemetryHistoryGroupByPayload<T extends MeterTelemetryHistoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MeterTelemetryHistoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MeterTelemetryHistoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MeterTelemetryHistoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MeterTelemetryHistoryGroupByOutputType[P]>;
}>>;
export type MeterTelemetryHistoryWhereInput = {
    AND?: Prisma.MeterTelemetryHistoryWhereInput | Prisma.MeterTelemetryHistoryWhereInput[];
    OR?: Prisma.MeterTelemetryHistoryWhereInput[];
    NOT?: Prisma.MeterTelemetryHistoryWhereInput | Prisma.MeterTelemetryHistoryWhereInput[];
    id?: Prisma.BigIntFilter<"MeterTelemetryHistory"> | bigint | number;
    meterId?: Prisma.StringFilter<"MeterTelemetryHistory"> | string;
    kwhConsumedAc?: Prisma.FloatFilter<"MeterTelemetryHistory"> | number;
    voltage?: Prisma.FloatFilter<"MeterTelemetryHistory"> | number;
    timestamp?: Prisma.DateTimeFilter<"MeterTelemetryHistory"> | Date | string;
};
export type MeterTelemetryHistoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    meterId?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type MeterTelemetryHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number;
    AND?: Prisma.MeterTelemetryHistoryWhereInput | Prisma.MeterTelemetryHistoryWhereInput[];
    OR?: Prisma.MeterTelemetryHistoryWhereInput[];
    NOT?: Prisma.MeterTelemetryHistoryWhereInput | Prisma.MeterTelemetryHistoryWhereInput[];
    meterId?: Prisma.StringFilter<"MeterTelemetryHistory"> | string;
    kwhConsumedAc?: Prisma.FloatFilter<"MeterTelemetryHistory"> | number;
    voltage?: Prisma.FloatFilter<"MeterTelemetryHistory"> | number;
    timestamp?: Prisma.DateTimeFilter<"MeterTelemetryHistory"> | Date | string;
}, "id">;
export type MeterTelemetryHistoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    meterId?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
    _count?: Prisma.MeterTelemetryHistoryCountOrderByAggregateInput;
    _avg?: Prisma.MeterTelemetryHistoryAvgOrderByAggregateInput;
    _max?: Prisma.MeterTelemetryHistoryMaxOrderByAggregateInput;
    _min?: Prisma.MeterTelemetryHistoryMinOrderByAggregateInput;
    _sum?: Prisma.MeterTelemetryHistorySumOrderByAggregateInput;
};
export type MeterTelemetryHistoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.MeterTelemetryHistoryScalarWhereWithAggregatesInput | Prisma.MeterTelemetryHistoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.MeterTelemetryHistoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MeterTelemetryHistoryScalarWhereWithAggregatesInput | Prisma.MeterTelemetryHistoryScalarWhereWithAggregatesInput[];
    id?: Prisma.BigIntWithAggregatesFilter<"MeterTelemetryHistory"> | bigint | number;
    meterId?: Prisma.StringWithAggregatesFilter<"MeterTelemetryHistory"> | string;
    kwhConsumedAc?: Prisma.FloatWithAggregatesFilter<"MeterTelemetryHistory"> | number;
    voltage?: Prisma.FloatWithAggregatesFilter<"MeterTelemetryHistory"> | number;
    timestamp?: Prisma.DateTimeWithAggregatesFilter<"MeterTelemetryHistory"> | Date | string;
};
export type MeterTelemetryHistoryCreateInput = {
    id?: bigint | number;
    meterId: string;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: Date | string;
};
export type MeterTelemetryHistoryUncheckedCreateInput = {
    id?: bigint | number;
    meterId: string;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: Date | string;
};
export type MeterTelemetryHistoryUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhConsumedAc?: Prisma.FloatFieldUpdateOperationsInput | number;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterTelemetryHistoryUncheckedUpdateInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhConsumedAc?: Prisma.FloatFieldUpdateOperationsInput | number;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterTelemetryHistoryCreateManyInput = {
    id?: bigint | number;
    meterId: string;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: Date | string;
};
export type MeterTelemetryHistoryUpdateManyMutationInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhConsumedAc?: Prisma.FloatFieldUpdateOperationsInput | number;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterTelemetryHistoryUncheckedUpdateManyInput = {
    id?: Prisma.BigIntFieldUpdateOperationsInput | bigint | number;
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    kwhConsumedAc?: Prisma.FloatFieldUpdateOperationsInput | number;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    timestamp?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterTelemetryHistoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    meterId?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type MeterTelemetryHistoryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
};
export type MeterTelemetryHistoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    meterId?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type MeterTelemetryHistoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    meterId?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    timestamp?: Prisma.SortOrder;
};
export type MeterTelemetryHistorySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    kwhConsumedAc?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
};
export type MeterTelemetryHistorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    meterId?: boolean;
    kwhConsumedAc?: boolean;
    voltage?: boolean;
    timestamp?: boolean;
}, ExtArgs["result"]["meterTelemetryHistory"]>;
export type MeterTelemetryHistorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    meterId?: boolean;
    kwhConsumedAc?: boolean;
    voltage?: boolean;
    timestamp?: boolean;
}, ExtArgs["result"]["meterTelemetryHistory"]>;
export type MeterTelemetryHistorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    meterId?: boolean;
    kwhConsumedAc?: boolean;
    voltage?: boolean;
    timestamp?: boolean;
}, ExtArgs["result"]["meterTelemetryHistory"]>;
export type MeterTelemetryHistorySelectScalar = {
    id?: boolean;
    meterId?: boolean;
    kwhConsumedAc?: boolean;
    voltage?: boolean;
    timestamp?: boolean;
};
export type MeterTelemetryHistoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "meterId" | "kwhConsumedAc" | "voltage" | "timestamp", ExtArgs["result"]["meterTelemetryHistory"]>;
export type $MeterTelemetryHistoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MeterTelemetryHistory";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: bigint;
        meterId: string;
        kwhConsumedAc: number;
        voltage: number;
        timestamp: Date;
    }, ExtArgs["result"]["meterTelemetryHistory"]>;
    composites: {};
};
export type MeterTelemetryHistoryGetPayload<S extends boolean | null | undefined | MeterTelemetryHistoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload, S>;
export type MeterTelemetryHistoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MeterTelemetryHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MeterTelemetryHistoryCountAggregateInputType | true;
};
export interface MeterTelemetryHistoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MeterTelemetryHistory'];
        meta: {
            name: 'MeterTelemetryHistory';
        };
    };
    /**
     * Find zero or one MeterTelemetryHistory that matches the filter.
     * @param {MeterTelemetryHistoryFindUniqueArgs} args - Arguments to find a MeterTelemetryHistory
     * @example
     * // Get one MeterTelemetryHistory
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeterTelemetryHistoryFindUniqueArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MeterTelemetryHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeterTelemetryHistoryFindUniqueOrThrowArgs} args - Arguments to find a MeterTelemetryHistory
     * @example
     * // Get one MeterTelemetryHistory
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeterTelemetryHistoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MeterTelemetryHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryFindFirstArgs} args - Arguments to find a MeterTelemetryHistory
     * @example
     * // Get one MeterTelemetryHistory
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeterTelemetryHistoryFindFirstArgs>(args?: Prisma.SelectSubset<T, MeterTelemetryHistoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MeterTelemetryHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryFindFirstOrThrowArgs} args - Arguments to find a MeterTelemetryHistory
     * @example
     * // Get one MeterTelemetryHistory
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeterTelemetryHistoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MeterTelemetryHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MeterTelemetryHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MeterTelemetryHistories
     * const meterTelemetryHistories = await prisma.meterTelemetryHistory.findMany()
     *
     * // Get first 10 MeterTelemetryHistories
     * const meterTelemetryHistories = await prisma.meterTelemetryHistory.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const meterTelemetryHistoryWithIdOnly = await prisma.meterTelemetryHistory.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MeterTelemetryHistoryFindManyArgs>(args?: Prisma.SelectSubset<T, MeterTelemetryHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MeterTelemetryHistory.
     * @param {MeterTelemetryHistoryCreateArgs} args - Arguments to create a MeterTelemetryHistory.
     * @example
     * // Create one MeterTelemetryHistory
     * const MeterTelemetryHistory = await prisma.meterTelemetryHistory.create({
     *   data: {
     *     // ... data to create a MeterTelemetryHistory
     *   }
     * })
     *
     */
    create<T extends MeterTelemetryHistoryCreateArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryCreateArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MeterTelemetryHistories.
     * @param {MeterTelemetryHistoryCreateManyArgs} args - Arguments to create many MeterTelemetryHistories.
     * @example
     * // Create many MeterTelemetryHistories
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MeterTelemetryHistoryCreateManyArgs>(args?: Prisma.SelectSubset<T, MeterTelemetryHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MeterTelemetryHistories and returns the data saved in the database.
     * @param {MeterTelemetryHistoryCreateManyAndReturnArgs} args - Arguments to create many MeterTelemetryHistories.
     * @example
     * // Create many MeterTelemetryHistories
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MeterTelemetryHistories and only return the `id`
     * const meterTelemetryHistoryWithIdOnly = await prisma.meterTelemetryHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MeterTelemetryHistoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MeterTelemetryHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MeterTelemetryHistory.
     * @param {MeterTelemetryHistoryDeleteArgs} args - Arguments to delete one MeterTelemetryHistory.
     * @example
     * // Delete one MeterTelemetryHistory
     * const MeterTelemetryHistory = await prisma.meterTelemetryHistory.delete({
     *   where: {
     *     // ... filter to delete one MeterTelemetryHistory
     *   }
     * })
     *
     */
    delete<T extends MeterTelemetryHistoryDeleteArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryDeleteArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MeterTelemetryHistory.
     * @param {MeterTelemetryHistoryUpdateArgs} args - Arguments to update one MeterTelemetryHistory.
     * @example
     * // Update one MeterTelemetryHistory
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MeterTelemetryHistoryUpdateArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryUpdateArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MeterTelemetryHistories.
     * @param {MeterTelemetryHistoryDeleteManyArgs} args - Arguments to filter MeterTelemetryHistories to delete.
     * @example
     * // Delete a few MeterTelemetryHistories
     * const { count } = await prisma.meterTelemetryHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MeterTelemetryHistoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, MeterTelemetryHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MeterTelemetryHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MeterTelemetryHistories
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MeterTelemetryHistoryUpdateManyArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MeterTelemetryHistories and returns the data updated in the database.
     * @param {MeterTelemetryHistoryUpdateManyAndReturnArgs} args - Arguments to update many MeterTelemetryHistories.
     * @example
     * // Update many MeterTelemetryHistories
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MeterTelemetryHistories and only return the `id`
     * const meterTelemetryHistoryWithIdOnly = await prisma.meterTelemetryHistory.updateManyAndReturn({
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
    updateManyAndReturn<T extends MeterTelemetryHistoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MeterTelemetryHistory.
     * @param {MeterTelemetryHistoryUpsertArgs} args - Arguments to update or create a MeterTelemetryHistory.
     * @example
     * // Update or create a MeterTelemetryHistory
     * const meterTelemetryHistory = await prisma.meterTelemetryHistory.upsert({
     *   create: {
     *     // ... data to create a MeterTelemetryHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MeterTelemetryHistory we want to update
     *   }
     * })
     */
    upsert<T extends MeterTelemetryHistoryUpsertArgs>(args: Prisma.SelectSubset<T, MeterTelemetryHistoryUpsertArgs<ExtArgs>>): Prisma.Prisma__MeterTelemetryHistoryClient<runtime.Types.Result.GetResult<Prisma.$MeterTelemetryHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MeterTelemetryHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryCountArgs} args - Arguments to filter MeterTelemetryHistories to count.
     * @example
     * // Count the number of MeterTelemetryHistories
     * const count = await prisma.meterTelemetryHistory.count({
     *   where: {
     *     // ... the filter for the MeterTelemetryHistories we want to count
     *   }
     * })
    **/
    count<T extends MeterTelemetryHistoryCountArgs>(args?: Prisma.Subset<T, MeterTelemetryHistoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MeterTelemetryHistoryCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MeterTelemetryHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MeterTelemetryHistoryAggregateArgs>(args: Prisma.Subset<T, MeterTelemetryHistoryAggregateArgs>): Prisma.PrismaPromise<GetMeterTelemetryHistoryAggregateType<T>>;
    /**
     * Group by MeterTelemetryHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterTelemetryHistoryGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MeterTelemetryHistoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MeterTelemetryHistoryGroupByArgs['orderBy'];
    } : {
        orderBy?: MeterTelemetryHistoryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MeterTelemetryHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeterTelemetryHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MeterTelemetryHistory model
     */
    readonly fields: MeterTelemetryHistoryFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MeterTelemetryHistory.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MeterTelemetryHistoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the MeterTelemetryHistory model
 */
export interface MeterTelemetryHistoryFieldRefs {
    readonly id: Prisma.FieldRef<"MeterTelemetryHistory", 'BigInt'>;
    readonly meterId: Prisma.FieldRef<"MeterTelemetryHistory", 'String'>;
    readonly kwhConsumedAc: Prisma.FieldRef<"MeterTelemetryHistory", 'Float'>;
    readonly voltage: Prisma.FieldRef<"MeterTelemetryHistory", 'Float'>;
    readonly timestamp: Prisma.FieldRef<"MeterTelemetryHistory", 'DateTime'>;
}
/**
 * MeterTelemetryHistory findUnique
 */
export type MeterTelemetryHistoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which MeterTelemetryHistory to fetch.
     */
    where: Prisma.MeterTelemetryHistoryWhereUniqueInput;
};
/**
 * MeterTelemetryHistory findUniqueOrThrow
 */
export type MeterTelemetryHistoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which MeterTelemetryHistory to fetch.
     */
    where: Prisma.MeterTelemetryHistoryWhereUniqueInput;
};
/**
 * MeterTelemetryHistory findFirst
 */
export type MeterTelemetryHistoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which MeterTelemetryHistory to fetch.
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterTelemetryHistories to fetch.
     */
    orderBy?: Prisma.MeterTelemetryHistoryOrderByWithRelationInput | Prisma.MeterTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MeterTelemetryHistories.
     */
    cursor?: Prisma.MeterTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterTelemetryHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MeterTelemetryHistories.
     */
    distinct?: Prisma.MeterTelemetryHistoryScalarFieldEnum | Prisma.MeterTelemetryHistoryScalarFieldEnum[];
};
/**
 * MeterTelemetryHistory findFirstOrThrow
 */
export type MeterTelemetryHistoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which MeterTelemetryHistory to fetch.
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterTelemetryHistories to fetch.
     */
    orderBy?: Prisma.MeterTelemetryHistoryOrderByWithRelationInput | Prisma.MeterTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MeterTelemetryHistories.
     */
    cursor?: Prisma.MeterTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterTelemetryHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MeterTelemetryHistories.
     */
    distinct?: Prisma.MeterTelemetryHistoryScalarFieldEnum | Prisma.MeterTelemetryHistoryScalarFieldEnum[];
};
/**
 * MeterTelemetryHistory findMany
 */
export type MeterTelemetryHistoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter, which MeterTelemetryHistories to fetch.
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterTelemetryHistories to fetch.
     */
    orderBy?: Prisma.MeterTelemetryHistoryOrderByWithRelationInput | Prisma.MeterTelemetryHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MeterTelemetryHistories.
     */
    cursor?: Prisma.MeterTelemetryHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterTelemetryHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterTelemetryHistories.
     */
    skip?: number;
    distinct?: Prisma.MeterTelemetryHistoryScalarFieldEnum | Prisma.MeterTelemetryHistoryScalarFieldEnum[];
};
/**
 * MeterTelemetryHistory create
 */
export type MeterTelemetryHistoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data needed to create a MeterTelemetryHistory.
     */
    data: Prisma.XOR<Prisma.MeterTelemetryHistoryCreateInput, Prisma.MeterTelemetryHistoryUncheckedCreateInput>;
};
/**
 * MeterTelemetryHistory createMany
 */
export type MeterTelemetryHistoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MeterTelemetryHistories.
     */
    data: Prisma.MeterTelemetryHistoryCreateManyInput | Prisma.MeterTelemetryHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MeterTelemetryHistory createManyAndReturn
 */
export type MeterTelemetryHistoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data used to create many MeterTelemetryHistories.
     */
    data: Prisma.MeterTelemetryHistoryCreateManyInput | Prisma.MeterTelemetryHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MeterTelemetryHistory update
 */
export type MeterTelemetryHistoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data needed to update a MeterTelemetryHistory.
     */
    data: Prisma.XOR<Prisma.MeterTelemetryHistoryUpdateInput, Prisma.MeterTelemetryHistoryUncheckedUpdateInput>;
    /**
     * Choose, which MeterTelemetryHistory to update.
     */
    where: Prisma.MeterTelemetryHistoryWhereUniqueInput;
};
/**
 * MeterTelemetryHistory updateMany
 */
export type MeterTelemetryHistoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MeterTelemetryHistories.
     */
    data: Prisma.XOR<Prisma.MeterTelemetryHistoryUpdateManyMutationInput, Prisma.MeterTelemetryHistoryUncheckedUpdateManyInput>;
    /**
     * Filter which MeterTelemetryHistories to update
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * Limit how many MeterTelemetryHistories to update.
     */
    limit?: number;
};
/**
 * MeterTelemetryHistory updateManyAndReturn
 */
export type MeterTelemetryHistoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The data used to update MeterTelemetryHistories.
     */
    data: Prisma.XOR<Prisma.MeterTelemetryHistoryUpdateManyMutationInput, Prisma.MeterTelemetryHistoryUncheckedUpdateManyInput>;
    /**
     * Filter which MeterTelemetryHistories to update
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * Limit how many MeterTelemetryHistories to update.
     */
    limit?: number;
};
/**
 * MeterTelemetryHistory upsert
 */
export type MeterTelemetryHistoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * The filter to search for the MeterTelemetryHistory to update in case it exists.
     */
    where: Prisma.MeterTelemetryHistoryWhereUniqueInput;
    /**
     * In case the MeterTelemetryHistory found by the `where` argument doesn't exist, create a new MeterTelemetryHistory with this data.
     */
    create: Prisma.XOR<Prisma.MeterTelemetryHistoryCreateInput, Prisma.MeterTelemetryHistoryUncheckedCreateInput>;
    /**
     * In case the MeterTelemetryHistory was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MeterTelemetryHistoryUpdateInput, Prisma.MeterTelemetryHistoryUncheckedUpdateInput>;
};
/**
 * MeterTelemetryHistory delete
 */
export type MeterTelemetryHistoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
    /**
     * Filter which MeterTelemetryHistory to delete.
     */
    where: Prisma.MeterTelemetryHistoryWhereUniqueInput;
};
/**
 * MeterTelemetryHistory deleteMany
 */
export type MeterTelemetryHistoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MeterTelemetryHistories to delete
     */
    where?: Prisma.MeterTelemetryHistoryWhereInput;
    /**
     * Limit how many MeterTelemetryHistories to delete.
     */
    limit?: number;
};
/**
 * MeterTelemetryHistory without action
 */
export type MeterTelemetryHistoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterTelemetryHistory
     */
    select?: Prisma.MeterTelemetryHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterTelemetryHistory
     */
    omit?: Prisma.MeterTelemetryHistoryOmit<ExtArgs> | null;
};
export {};
//# sourceMappingURL=MeterTelemetryHistory.d.ts.map