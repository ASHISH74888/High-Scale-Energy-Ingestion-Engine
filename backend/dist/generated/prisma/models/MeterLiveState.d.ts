import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model MeterLiveState
 *
 */
export type MeterLiveStateModel = runtime.Types.Result.DefaultSelection<Prisma.$MeterLiveStatePayload>;
export type AggregateMeterLiveState = {
    _count: MeterLiveStateCountAggregateOutputType | null;
    _avg: MeterLiveStateAvgAggregateOutputType | null;
    _sum: MeterLiveStateSumAggregateOutputType | null;
    _min: MeterLiveStateMinAggregateOutputType | null;
    _max: MeterLiveStateMaxAggregateOutputType | null;
};
export type MeterLiveStateAvgAggregateOutputType = {
    voltage: number | null;
};
export type MeterLiveStateSumAggregateOutputType = {
    voltage: number | null;
};
export type MeterLiveStateMinAggregateOutputType = {
    meterId: string | null;
    voltage: number | null;
    lastUpdated: Date | null;
};
export type MeterLiveStateMaxAggregateOutputType = {
    meterId: string | null;
    voltage: number | null;
    lastUpdated: Date | null;
};
export type MeterLiveStateCountAggregateOutputType = {
    meterId: number;
    voltage: number;
    lastUpdated: number;
    _all: number;
};
export type MeterLiveStateAvgAggregateInputType = {
    voltage?: true;
};
export type MeterLiveStateSumAggregateInputType = {
    voltage?: true;
};
export type MeterLiveStateMinAggregateInputType = {
    meterId?: true;
    voltage?: true;
    lastUpdated?: true;
};
export type MeterLiveStateMaxAggregateInputType = {
    meterId?: true;
    voltage?: true;
    lastUpdated?: true;
};
export type MeterLiveStateCountAggregateInputType = {
    meterId?: true;
    voltage?: true;
    lastUpdated?: true;
    _all?: true;
};
export type MeterLiveStateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MeterLiveState to aggregate.
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterLiveStates to fetch.
     */
    orderBy?: Prisma.MeterLiveStateOrderByWithRelationInput | Prisma.MeterLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MeterLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterLiveStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MeterLiveStates
    **/
    _count?: true | MeterLiveStateCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MeterLiveStateAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MeterLiveStateSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MeterLiveStateMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MeterLiveStateMaxAggregateInputType;
};
export type GetMeterLiveStateAggregateType<T extends MeterLiveStateAggregateArgs> = {
    [P in keyof T & keyof AggregateMeterLiveState]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMeterLiveState[P]> : Prisma.GetScalarType<T[P], AggregateMeterLiveState[P]>;
};
export type MeterLiveStateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeterLiveStateWhereInput;
    orderBy?: Prisma.MeterLiveStateOrderByWithAggregationInput | Prisma.MeterLiveStateOrderByWithAggregationInput[];
    by: Prisma.MeterLiveStateScalarFieldEnum[] | Prisma.MeterLiveStateScalarFieldEnum;
    having?: Prisma.MeterLiveStateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MeterLiveStateCountAggregateInputType | true;
    _avg?: MeterLiveStateAvgAggregateInputType;
    _sum?: MeterLiveStateSumAggregateInputType;
    _min?: MeterLiveStateMinAggregateInputType;
    _max?: MeterLiveStateMaxAggregateInputType;
};
export type MeterLiveStateGroupByOutputType = {
    meterId: string;
    voltage: number;
    lastUpdated: Date;
    _count: MeterLiveStateCountAggregateOutputType | null;
    _avg: MeterLiveStateAvgAggregateOutputType | null;
    _sum: MeterLiveStateSumAggregateOutputType | null;
    _min: MeterLiveStateMinAggregateOutputType | null;
    _max: MeterLiveStateMaxAggregateOutputType | null;
};
type GetMeterLiveStateGroupByPayload<T extends MeterLiveStateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MeterLiveStateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MeterLiveStateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MeterLiveStateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MeterLiveStateGroupByOutputType[P]>;
}>>;
export type MeterLiveStateWhereInput = {
    AND?: Prisma.MeterLiveStateWhereInput | Prisma.MeterLiveStateWhereInput[];
    OR?: Prisma.MeterLiveStateWhereInput[];
    NOT?: Prisma.MeterLiveStateWhereInput | Prisma.MeterLiveStateWhereInput[];
    meterId?: Prisma.StringFilter<"MeterLiveState"> | string;
    voltage?: Prisma.FloatFilter<"MeterLiveState"> | number;
    lastUpdated?: Prisma.DateTimeFilter<"MeterLiveState"> | Date | string;
};
export type MeterLiveStateOrderByWithRelationInput = {
    meterId?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type MeterLiveStateWhereUniqueInput = Prisma.AtLeast<{
    meterId?: string;
    AND?: Prisma.MeterLiveStateWhereInput | Prisma.MeterLiveStateWhereInput[];
    OR?: Prisma.MeterLiveStateWhereInput[];
    NOT?: Prisma.MeterLiveStateWhereInput | Prisma.MeterLiveStateWhereInput[];
    voltage?: Prisma.FloatFilter<"MeterLiveState"> | number;
    lastUpdated?: Prisma.DateTimeFilter<"MeterLiveState"> | Date | string;
}, "meterId">;
export type MeterLiveStateOrderByWithAggregationInput = {
    meterId?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
    _count?: Prisma.MeterLiveStateCountOrderByAggregateInput;
    _avg?: Prisma.MeterLiveStateAvgOrderByAggregateInput;
    _max?: Prisma.MeterLiveStateMaxOrderByAggregateInput;
    _min?: Prisma.MeterLiveStateMinOrderByAggregateInput;
    _sum?: Prisma.MeterLiveStateSumOrderByAggregateInput;
};
export type MeterLiveStateScalarWhereWithAggregatesInput = {
    AND?: Prisma.MeterLiveStateScalarWhereWithAggregatesInput | Prisma.MeterLiveStateScalarWhereWithAggregatesInput[];
    OR?: Prisma.MeterLiveStateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MeterLiveStateScalarWhereWithAggregatesInput | Prisma.MeterLiveStateScalarWhereWithAggregatesInput[];
    meterId?: Prisma.StringWithAggregatesFilter<"MeterLiveState"> | string;
    voltage?: Prisma.FloatWithAggregatesFilter<"MeterLiveState"> | number;
    lastUpdated?: Prisma.DateTimeWithAggregatesFilter<"MeterLiveState"> | Date | string;
};
export type MeterLiveStateCreateInput = {
    meterId: string;
    voltage: number;
    lastUpdated: Date | string;
};
export type MeterLiveStateUncheckedCreateInput = {
    meterId: string;
    voltage: number;
    lastUpdated: Date | string;
};
export type MeterLiveStateUpdateInput = {
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterLiveStateUncheckedUpdateInput = {
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterLiveStateCreateManyInput = {
    meterId: string;
    voltage: number;
    lastUpdated: Date | string;
};
export type MeterLiveStateUpdateManyMutationInput = {
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterLiveStateUncheckedUpdateManyInput = {
    meterId?: Prisma.StringFieldUpdateOperationsInput | string;
    voltage?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MeterLiveStateCountOrderByAggregateInput = {
    meterId?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type MeterLiveStateAvgOrderByAggregateInput = {
    voltage?: Prisma.SortOrder;
};
export type MeterLiveStateMaxOrderByAggregateInput = {
    meterId?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type MeterLiveStateMinOrderByAggregateInput = {
    meterId?: Prisma.SortOrder;
    voltage?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type MeterLiveStateSumOrderByAggregateInput = {
    voltage?: Prisma.SortOrder;
};
export type MeterLiveStateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    meterId?: boolean;
    voltage?: boolean;
    lastUpdated?: boolean;
}, ExtArgs["result"]["meterLiveState"]>;
export type MeterLiveStateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    meterId?: boolean;
    voltage?: boolean;
    lastUpdated?: boolean;
}, ExtArgs["result"]["meterLiveState"]>;
export type MeterLiveStateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    meterId?: boolean;
    voltage?: boolean;
    lastUpdated?: boolean;
}, ExtArgs["result"]["meterLiveState"]>;
export type MeterLiveStateSelectScalar = {
    meterId?: boolean;
    voltage?: boolean;
    lastUpdated?: boolean;
};
export type MeterLiveStateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"meterId" | "voltage" | "lastUpdated", ExtArgs["result"]["meterLiveState"]>;
export type $MeterLiveStatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MeterLiveState";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        meterId: string;
        voltage: number;
        lastUpdated: Date;
    }, ExtArgs["result"]["meterLiveState"]>;
    composites: {};
};
export type MeterLiveStateGetPayload<S extends boolean | null | undefined | MeterLiveStateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload, S>;
export type MeterLiveStateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MeterLiveStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MeterLiveStateCountAggregateInputType | true;
};
export interface MeterLiveStateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MeterLiveState'];
        meta: {
            name: 'MeterLiveState';
        };
    };
    /**
     * Find zero or one MeterLiveState that matches the filter.
     * @param {MeterLiveStateFindUniqueArgs} args - Arguments to find a MeterLiveState
     * @example
     * // Get one MeterLiveState
     * const meterLiveState = await prisma.meterLiveState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeterLiveStateFindUniqueArgs>(args: Prisma.SelectSubset<T, MeterLiveStateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MeterLiveState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeterLiveStateFindUniqueOrThrowArgs} args - Arguments to find a MeterLiveState
     * @example
     * // Get one MeterLiveState
     * const meterLiveState = await prisma.meterLiveState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeterLiveStateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MeterLiveStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MeterLiveState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateFindFirstArgs} args - Arguments to find a MeterLiveState
     * @example
     * // Get one MeterLiveState
     * const meterLiveState = await prisma.meterLiveState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeterLiveStateFindFirstArgs>(args?: Prisma.SelectSubset<T, MeterLiveStateFindFirstArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MeterLiveState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateFindFirstOrThrowArgs} args - Arguments to find a MeterLiveState
     * @example
     * // Get one MeterLiveState
     * const meterLiveState = await prisma.meterLiveState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeterLiveStateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MeterLiveStateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MeterLiveStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MeterLiveStates
     * const meterLiveStates = await prisma.meterLiveState.findMany()
     *
     * // Get first 10 MeterLiveStates
     * const meterLiveStates = await prisma.meterLiveState.findMany({ take: 10 })
     *
     * // Only select the `meterId`
     * const meterLiveStateWithMeterIdOnly = await prisma.meterLiveState.findMany({ select: { meterId: true } })
     *
     */
    findMany<T extends MeterLiveStateFindManyArgs>(args?: Prisma.SelectSubset<T, MeterLiveStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MeterLiveState.
     * @param {MeterLiveStateCreateArgs} args - Arguments to create a MeterLiveState.
     * @example
     * // Create one MeterLiveState
     * const MeterLiveState = await prisma.meterLiveState.create({
     *   data: {
     *     // ... data to create a MeterLiveState
     *   }
     * })
     *
     */
    create<T extends MeterLiveStateCreateArgs>(args: Prisma.SelectSubset<T, MeterLiveStateCreateArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MeterLiveStates.
     * @param {MeterLiveStateCreateManyArgs} args - Arguments to create many MeterLiveStates.
     * @example
     * // Create many MeterLiveStates
     * const meterLiveState = await prisma.meterLiveState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MeterLiveStateCreateManyArgs>(args?: Prisma.SelectSubset<T, MeterLiveStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MeterLiveStates and returns the data saved in the database.
     * @param {MeterLiveStateCreateManyAndReturnArgs} args - Arguments to create many MeterLiveStates.
     * @example
     * // Create many MeterLiveStates
     * const meterLiveState = await prisma.meterLiveState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MeterLiveStates and only return the `meterId`
     * const meterLiveStateWithMeterIdOnly = await prisma.meterLiveState.createManyAndReturn({
     *   select: { meterId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MeterLiveStateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MeterLiveStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MeterLiveState.
     * @param {MeterLiveStateDeleteArgs} args - Arguments to delete one MeterLiveState.
     * @example
     * // Delete one MeterLiveState
     * const MeterLiveState = await prisma.meterLiveState.delete({
     *   where: {
     *     // ... filter to delete one MeterLiveState
     *   }
     * })
     *
     */
    delete<T extends MeterLiveStateDeleteArgs>(args: Prisma.SelectSubset<T, MeterLiveStateDeleteArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MeterLiveState.
     * @param {MeterLiveStateUpdateArgs} args - Arguments to update one MeterLiveState.
     * @example
     * // Update one MeterLiveState
     * const meterLiveState = await prisma.meterLiveState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MeterLiveStateUpdateArgs>(args: Prisma.SelectSubset<T, MeterLiveStateUpdateArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MeterLiveStates.
     * @param {MeterLiveStateDeleteManyArgs} args - Arguments to filter MeterLiveStates to delete.
     * @example
     * // Delete a few MeterLiveStates
     * const { count } = await prisma.meterLiveState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MeterLiveStateDeleteManyArgs>(args?: Prisma.SelectSubset<T, MeterLiveStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MeterLiveStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MeterLiveStates
     * const meterLiveState = await prisma.meterLiveState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MeterLiveStateUpdateManyArgs>(args: Prisma.SelectSubset<T, MeterLiveStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MeterLiveStates and returns the data updated in the database.
     * @param {MeterLiveStateUpdateManyAndReturnArgs} args - Arguments to update many MeterLiveStates.
     * @example
     * // Update many MeterLiveStates
     * const meterLiveState = await prisma.meterLiveState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MeterLiveStates and only return the `meterId`
     * const meterLiveStateWithMeterIdOnly = await prisma.meterLiveState.updateManyAndReturn({
     *   select: { meterId: true },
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
    updateManyAndReturn<T extends MeterLiveStateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MeterLiveStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MeterLiveState.
     * @param {MeterLiveStateUpsertArgs} args - Arguments to update or create a MeterLiveState.
     * @example
     * // Update or create a MeterLiveState
     * const meterLiveState = await prisma.meterLiveState.upsert({
     *   create: {
     *     // ... data to create a MeterLiveState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MeterLiveState we want to update
     *   }
     * })
     */
    upsert<T extends MeterLiveStateUpsertArgs>(args: Prisma.SelectSubset<T, MeterLiveStateUpsertArgs<ExtArgs>>): Prisma.Prisma__MeterLiveStateClient<runtime.Types.Result.GetResult<Prisma.$MeterLiveStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MeterLiveStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateCountArgs} args - Arguments to filter MeterLiveStates to count.
     * @example
     * // Count the number of MeterLiveStates
     * const count = await prisma.meterLiveState.count({
     *   where: {
     *     // ... the filter for the MeterLiveStates we want to count
     *   }
     * })
    **/
    count<T extends MeterLiveStateCountArgs>(args?: Prisma.Subset<T, MeterLiveStateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MeterLiveStateCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MeterLiveState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MeterLiveStateAggregateArgs>(args: Prisma.Subset<T, MeterLiveStateAggregateArgs>): Prisma.PrismaPromise<GetMeterLiveStateAggregateType<T>>;
    /**
     * Group by MeterLiveState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeterLiveStateGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MeterLiveStateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MeterLiveStateGroupByArgs['orderBy'];
    } : {
        orderBy?: MeterLiveStateGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MeterLiveStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeterLiveStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MeterLiveState model
     */
    readonly fields: MeterLiveStateFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MeterLiveState.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MeterLiveStateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the MeterLiveState model
 */
export interface MeterLiveStateFieldRefs {
    readonly meterId: Prisma.FieldRef<"MeterLiveState", 'String'>;
    readonly voltage: Prisma.FieldRef<"MeterLiveState", 'Float'>;
    readonly lastUpdated: Prisma.FieldRef<"MeterLiveState", 'DateTime'>;
}
/**
 * MeterLiveState findUnique
 */
export type MeterLiveStateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which MeterLiveState to fetch.
     */
    where: Prisma.MeterLiveStateWhereUniqueInput;
};
/**
 * MeterLiveState findUniqueOrThrow
 */
export type MeterLiveStateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which MeterLiveState to fetch.
     */
    where: Prisma.MeterLiveStateWhereUniqueInput;
};
/**
 * MeterLiveState findFirst
 */
export type MeterLiveStateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which MeterLiveState to fetch.
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterLiveStates to fetch.
     */
    orderBy?: Prisma.MeterLiveStateOrderByWithRelationInput | Prisma.MeterLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MeterLiveStates.
     */
    cursor?: Prisma.MeterLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterLiveStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MeterLiveStates.
     */
    distinct?: Prisma.MeterLiveStateScalarFieldEnum | Prisma.MeterLiveStateScalarFieldEnum[];
};
/**
 * MeterLiveState findFirstOrThrow
 */
export type MeterLiveStateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which MeterLiveState to fetch.
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterLiveStates to fetch.
     */
    orderBy?: Prisma.MeterLiveStateOrderByWithRelationInput | Prisma.MeterLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MeterLiveStates.
     */
    cursor?: Prisma.MeterLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterLiveStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MeterLiveStates.
     */
    distinct?: Prisma.MeterLiveStateScalarFieldEnum | Prisma.MeterLiveStateScalarFieldEnum[];
};
/**
 * MeterLiveState findMany
 */
export type MeterLiveStateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which MeterLiveStates to fetch.
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MeterLiveStates to fetch.
     */
    orderBy?: Prisma.MeterLiveStateOrderByWithRelationInput | Prisma.MeterLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MeterLiveStates.
     */
    cursor?: Prisma.MeterLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MeterLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MeterLiveStates.
     */
    skip?: number;
    distinct?: Prisma.MeterLiveStateScalarFieldEnum | Prisma.MeterLiveStateScalarFieldEnum[];
};
/**
 * MeterLiveState create
 */
export type MeterLiveStateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * The data needed to create a MeterLiveState.
     */
    data: Prisma.XOR<Prisma.MeterLiveStateCreateInput, Prisma.MeterLiveStateUncheckedCreateInput>;
};
/**
 * MeterLiveState createMany
 */
export type MeterLiveStateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MeterLiveStates.
     */
    data: Prisma.MeterLiveStateCreateManyInput | Prisma.MeterLiveStateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MeterLiveState createManyAndReturn
 */
export type MeterLiveStateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * The data used to create many MeterLiveStates.
     */
    data: Prisma.MeterLiveStateCreateManyInput | Prisma.MeterLiveStateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MeterLiveState update
 */
export type MeterLiveStateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * The data needed to update a MeterLiveState.
     */
    data: Prisma.XOR<Prisma.MeterLiveStateUpdateInput, Prisma.MeterLiveStateUncheckedUpdateInput>;
    /**
     * Choose, which MeterLiveState to update.
     */
    where: Prisma.MeterLiveStateWhereUniqueInput;
};
/**
 * MeterLiveState updateMany
 */
export type MeterLiveStateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MeterLiveStates.
     */
    data: Prisma.XOR<Prisma.MeterLiveStateUpdateManyMutationInput, Prisma.MeterLiveStateUncheckedUpdateManyInput>;
    /**
     * Filter which MeterLiveStates to update
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * Limit how many MeterLiveStates to update.
     */
    limit?: number;
};
/**
 * MeterLiveState updateManyAndReturn
 */
export type MeterLiveStateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * The data used to update MeterLiveStates.
     */
    data: Prisma.XOR<Prisma.MeterLiveStateUpdateManyMutationInput, Prisma.MeterLiveStateUncheckedUpdateManyInput>;
    /**
     * Filter which MeterLiveStates to update
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * Limit how many MeterLiveStates to update.
     */
    limit?: number;
};
/**
 * MeterLiveState upsert
 */
export type MeterLiveStateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * The filter to search for the MeterLiveState to update in case it exists.
     */
    where: Prisma.MeterLiveStateWhereUniqueInput;
    /**
     * In case the MeterLiveState found by the `where` argument doesn't exist, create a new MeterLiveState with this data.
     */
    create: Prisma.XOR<Prisma.MeterLiveStateCreateInput, Prisma.MeterLiveStateUncheckedCreateInput>;
    /**
     * In case the MeterLiveState was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MeterLiveStateUpdateInput, Prisma.MeterLiveStateUncheckedUpdateInput>;
};
/**
 * MeterLiveState delete
 */
export type MeterLiveStateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
    /**
     * Filter which MeterLiveState to delete.
     */
    where: Prisma.MeterLiveStateWhereUniqueInput;
};
/**
 * MeterLiveState deleteMany
 */
export type MeterLiveStateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MeterLiveStates to delete
     */
    where?: Prisma.MeterLiveStateWhereInput;
    /**
     * Limit how many MeterLiveStates to delete.
     */
    limit?: number;
};
/**
 * MeterLiveState without action
 */
export type MeterLiveStateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeterLiveState
     */
    select?: Prisma.MeterLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeterLiveState
     */
    omit?: Prisma.MeterLiveStateOmit<ExtArgs> | null;
};
export {};
//# sourceMappingURL=MeterLiveState.d.ts.map