import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model VehicleLiveState
 *
 */
export type VehicleLiveStateModel = runtime.Types.Result.DefaultSelection<Prisma.$VehicleLiveStatePayload>;
export type AggregateVehicleLiveState = {
    _count: VehicleLiveStateCountAggregateOutputType | null;
    _avg: VehicleLiveStateAvgAggregateOutputType | null;
    _sum: VehicleLiveStateSumAggregateOutputType | null;
    _min: VehicleLiveStateMinAggregateOutputType | null;
    _max: VehicleLiveStateMaxAggregateOutputType | null;
};
export type VehicleLiveStateAvgAggregateOutputType = {
    soc: number | null;
    batteryTemp: number | null;
};
export type VehicleLiveStateSumAggregateOutputType = {
    soc: number | null;
    batteryTemp: number | null;
};
export type VehicleLiveStateMinAggregateOutputType = {
    vehicleId: string | null;
    soc: number | null;
    batteryTemp: number | null;
    lastUpdated: Date | null;
};
export type VehicleLiveStateMaxAggregateOutputType = {
    vehicleId: string | null;
    soc: number | null;
    batteryTemp: number | null;
    lastUpdated: Date | null;
};
export type VehicleLiveStateCountAggregateOutputType = {
    vehicleId: number;
    soc: number;
    batteryTemp: number;
    lastUpdated: number;
    _all: number;
};
export type VehicleLiveStateAvgAggregateInputType = {
    soc?: true;
    batteryTemp?: true;
};
export type VehicleLiveStateSumAggregateInputType = {
    soc?: true;
    batteryTemp?: true;
};
export type VehicleLiveStateMinAggregateInputType = {
    vehicleId?: true;
    soc?: true;
    batteryTemp?: true;
    lastUpdated?: true;
};
export type VehicleLiveStateMaxAggregateInputType = {
    vehicleId?: true;
    soc?: true;
    batteryTemp?: true;
    lastUpdated?: true;
};
export type VehicleLiveStateCountAggregateInputType = {
    vehicleId?: true;
    soc?: true;
    batteryTemp?: true;
    lastUpdated?: true;
    _all?: true;
};
export type VehicleLiveStateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which VehicleLiveState to aggregate.
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleLiveStates to fetch.
     */
    orderBy?: Prisma.VehicleLiveStateOrderByWithRelationInput | Prisma.VehicleLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.VehicleLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleLiveStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned VehicleLiveStates
    **/
    _count?: true | VehicleLiveStateCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: VehicleLiveStateAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: VehicleLiveStateSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: VehicleLiveStateMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: VehicleLiveStateMaxAggregateInputType;
};
export type GetVehicleLiveStateAggregateType<T extends VehicleLiveStateAggregateArgs> = {
    [P in keyof T & keyof AggregateVehicleLiveState]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVehicleLiveState[P]> : Prisma.GetScalarType<T[P], AggregateVehicleLiveState[P]>;
};
export type VehicleLiveStateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VehicleLiveStateWhereInput;
    orderBy?: Prisma.VehicleLiveStateOrderByWithAggregationInput | Prisma.VehicleLiveStateOrderByWithAggregationInput[];
    by: Prisma.VehicleLiveStateScalarFieldEnum[] | Prisma.VehicleLiveStateScalarFieldEnum;
    having?: Prisma.VehicleLiveStateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VehicleLiveStateCountAggregateInputType | true;
    _avg?: VehicleLiveStateAvgAggregateInputType;
    _sum?: VehicleLiveStateSumAggregateInputType;
    _min?: VehicleLiveStateMinAggregateInputType;
    _max?: VehicleLiveStateMaxAggregateInputType;
};
export type VehicleLiveStateGroupByOutputType = {
    vehicleId: string;
    soc: number;
    batteryTemp: number;
    lastUpdated: Date;
    _count: VehicleLiveStateCountAggregateOutputType | null;
    _avg: VehicleLiveStateAvgAggregateOutputType | null;
    _sum: VehicleLiveStateSumAggregateOutputType | null;
    _min: VehicleLiveStateMinAggregateOutputType | null;
    _max: VehicleLiveStateMaxAggregateOutputType | null;
};
type GetVehicleLiveStateGroupByPayload<T extends VehicleLiveStateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VehicleLiveStateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VehicleLiveStateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VehicleLiveStateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VehicleLiveStateGroupByOutputType[P]>;
}>>;
export type VehicleLiveStateWhereInput = {
    AND?: Prisma.VehicleLiveStateWhereInput | Prisma.VehicleLiveStateWhereInput[];
    OR?: Prisma.VehicleLiveStateWhereInput[];
    NOT?: Prisma.VehicleLiveStateWhereInput | Prisma.VehicleLiveStateWhereInput[];
    vehicleId?: Prisma.StringFilter<"VehicleLiveState"> | string;
    soc?: Prisma.IntFilter<"VehicleLiveState"> | number;
    batteryTemp?: Prisma.FloatFilter<"VehicleLiveState"> | number;
    lastUpdated?: Prisma.DateTimeFilter<"VehicleLiveState"> | Date | string;
};
export type VehicleLiveStateOrderByWithRelationInput = {
    vehicleId?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type VehicleLiveStateWhereUniqueInput = Prisma.AtLeast<{
    vehicleId?: string;
    AND?: Prisma.VehicleLiveStateWhereInput | Prisma.VehicleLiveStateWhereInput[];
    OR?: Prisma.VehicleLiveStateWhereInput[];
    NOT?: Prisma.VehicleLiveStateWhereInput | Prisma.VehicleLiveStateWhereInput[];
    soc?: Prisma.IntFilter<"VehicleLiveState"> | number;
    batteryTemp?: Prisma.FloatFilter<"VehicleLiveState"> | number;
    lastUpdated?: Prisma.DateTimeFilter<"VehicleLiveState"> | Date | string;
}, "vehicleId">;
export type VehicleLiveStateOrderByWithAggregationInput = {
    vehicleId?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
    _count?: Prisma.VehicleLiveStateCountOrderByAggregateInput;
    _avg?: Prisma.VehicleLiveStateAvgOrderByAggregateInput;
    _max?: Prisma.VehicleLiveStateMaxOrderByAggregateInput;
    _min?: Prisma.VehicleLiveStateMinOrderByAggregateInput;
    _sum?: Prisma.VehicleLiveStateSumOrderByAggregateInput;
};
export type VehicleLiveStateScalarWhereWithAggregatesInput = {
    AND?: Prisma.VehicleLiveStateScalarWhereWithAggregatesInput | Prisma.VehicleLiveStateScalarWhereWithAggregatesInput[];
    OR?: Prisma.VehicleLiveStateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VehicleLiveStateScalarWhereWithAggregatesInput | Prisma.VehicleLiveStateScalarWhereWithAggregatesInput[];
    vehicleId?: Prisma.StringWithAggregatesFilter<"VehicleLiveState"> | string;
    soc?: Prisma.IntWithAggregatesFilter<"VehicleLiveState"> | number;
    batteryTemp?: Prisma.FloatWithAggregatesFilter<"VehicleLiveState"> | number;
    lastUpdated?: Prisma.DateTimeWithAggregatesFilter<"VehicleLiveState"> | Date | string;
};
export type VehicleLiveStateCreateInput = {
    vehicleId: string;
    soc: number;
    batteryTemp: number;
    lastUpdated: Date | string;
};
export type VehicleLiveStateUncheckedCreateInput = {
    vehicleId: string;
    soc: number;
    batteryTemp: number;
    lastUpdated: Date | string;
};
export type VehicleLiveStateUpdateInput = {
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleLiveStateUncheckedUpdateInput = {
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleLiveStateCreateManyInput = {
    vehicleId: string;
    soc: number;
    batteryTemp: number;
    lastUpdated: Date | string;
};
export type VehicleLiveStateUpdateManyMutationInput = {
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleLiveStateUncheckedUpdateManyInput = {
    vehicleId?: Prisma.StringFieldUpdateOperationsInput | string;
    soc?: Prisma.IntFieldUpdateOperationsInput | number;
    batteryTemp?: Prisma.FloatFieldUpdateOperationsInput | number;
    lastUpdated?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type VehicleLiveStateCountOrderByAggregateInput = {
    vehicleId?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type VehicleLiveStateAvgOrderByAggregateInput = {
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
};
export type VehicleLiveStateMaxOrderByAggregateInput = {
    vehicleId?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type VehicleLiveStateMinOrderByAggregateInput = {
    vehicleId?: Prisma.SortOrder;
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
    lastUpdated?: Prisma.SortOrder;
};
export type VehicleLiveStateSumOrderByAggregateInput = {
    soc?: Prisma.SortOrder;
    batteryTemp?: Prisma.SortOrder;
};
export type VehicleLiveStateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    vehicleId?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    lastUpdated?: boolean;
}, ExtArgs["result"]["vehicleLiveState"]>;
export type VehicleLiveStateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    vehicleId?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    lastUpdated?: boolean;
}, ExtArgs["result"]["vehicleLiveState"]>;
export type VehicleLiveStateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    vehicleId?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    lastUpdated?: boolean;
}, ExtArgs["result"]["vehicleLiveState"]>;
export type VehicleLiveStateSelectScalar = {
    vehicleId?: boolean;
    soc?: boolean;
    batteryTemp?: boolean;
    lastUpdated?: boolean;
};
export type VehicleLiveStateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"vehicleId" | "soc" | "batteryTemp" | "lastUpdated", ExtArgs["result"]["vehicleLiveState"]>;
export type $VehicleLiveStatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "VehicleLiveState";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        vehicleId: string;
        soc: number;
        batteryTemp: number;
        lastUpdated: Date;
    }, ExtArgs["result"]["vehicleLiveState"]>;
    composites: {};
};
export type VehicleLiveStateGetPayload<S extends boolean | null | undefined | VehicleLiveStateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload, S>;
export type VehicleLiveStateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VehicleLiveStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VehicleLiveStateCountAggregateInputType | true;
};
export interface VehicleLiveStateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['VehicleLiveState'];
        meta: {
            name: 'VehicleLiveState';
        };
    };
    /**
     * Find zero or one VehicleLiveState that matches the filter.
     * @param {VehicleLiveStateFindUniqueArgs} args - Arguments to find a VehicleLiveState
     * @example
     * // Get one VehicleLiveState
     * const vehicleLiveState = await prisma.vehicleLiveState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VehicleLiveStateFindUniqueArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one VehicleLiveState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VehicleLiveStateFindUniqueOrThrowArgs} args - Arguments to find a VehicleLiveState
     * @example
     * // Get one VehicleLiveState
     * const vehicleLiveState = await prisma.vehicleLiveState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VehicleLiveStateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first VehicleLiveState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateFindFirstArgs} args - Arguments to find a VehicleLiveState
     * @example
     * // Get one VehicleLiveState
     * const vehicleLiveState = await prisma.vehicleLiveState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VehicleLiveStateFindFirstArgs>(args?: Prisma.SelectSubset<T, VehicleLiveStateFindFirstArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first VehicleLiveState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateFindFirstOrThrowArgs} args - Arguments to find a VehicleLiveState
     * @example
     * // Get one VehicleLiveState
     * const vehicleLiveState = await prisma.vehicleLiveState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VehicleLiveStateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VehicleLiveStateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more VehicleLiveStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VehicleLiveStates
     * const vehicleLiveStates = await prisma.vehicleLiveState.findMany()
     *
     * // Get first 10 VehicleLiveStates
     * const vehicleLiveStates = await prisma.vehicleLiveState.findMany({ take: 10 })
     *
     * // Only select the `vehicleId`
     * const vehicleLiveStateWithVehicleIdOnly = await prisma.vehicleLiveState.findMany({ select: { vehicleId: true } })
     *
     */
    findMany<T extends VehicleLiveStateFindManyArgs>(args?: Prisma.SelectSubset<T, VehicleLiveStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a VehicleLiveState.
     * @param {VehicleLiveStateCreateArgs} args - Arguments to create a VehicleLiveState.
     * @example
     * // Create one VehicleLiveState
     * const VehicleLiveState = await prisma.vehicleLiveState.create({
     *   data: {
     *     // ... data to create a VehicleLiveState
     *   }
     * })
     *
     */
    create<T extends VehicleLiveStateCreateArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateCreateArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many VehicleLiveStates.
     * @param {VehicleLiveStateCreateManyArgs} args - Arguments to create many VehicleLiveStates.
     * @example
     * // Create many VehicleLiveStates
     * const vehicleLiveState = await prisma.vehicleLiveState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends VehicleLiveStateCreateManyArgs>(args?: Prisma.SelectSubset<T, VehicleLiveStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many VehicleLiveStates and returns the data saved in the database.
     * @param {VehicleLiveStateCreateManyAndReturnArgs} args - Arguments to create many VehicleLiveStates.
     * @example
     * // Create many VehicleLiveStates
     * const vehicleLiveState = await prisma.vehicleLiveState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many VehicleLiveStates and only return the `vehicleId`
     * const vehicleLiveStateWithVehicleIdOnly = await prisma.vehicleLiveState.createManyAndReturn({
     *   select: { vehicleId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends VehicleLiveStateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VehicleLiveStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a VehicleLiveState.
     * @param {VehicleLiveStateDeleteArgs} args - Arguments to delete one VehicleLiveState.
     * @example
     * // Delete one VehicleLiveState
     * const VehicleLiveState = await prisma.vehicleLiveState.delete({
     *   where: {
     *     // ... filter to delete one VehicleLiveState
     *   }
     * })
     *
     */
    delete<T extends VehicleLiveStateDeleteArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateDeleteArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one VehicleLiveState.
     * @param {VehicleLiveStateUpdateArgs} args - Arguments to update one VehicleLiveState.
     * @example
     * // Update one VehicleLiveState
     * const vehicleLiveState = await prisma.vehicleLiveState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends VehicleLiveStateUpdateArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateUpdateArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more VehicleLiveStates.
     * @param {VehicleLiveStateDeleteManyArgs} args - Arguments to filter VehicleLiveStates to delete.
     * @example
     * // Delete a few VehicleLiveStates
     * const { count } = await prisma.vehicleLiveState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends VehicleLiveStateDeleteManyArgs>(args?: Prisma.SelectSubset<T, VehicleLiveStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more VehicleLiveStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VehicleLiveStates
     * const vehicleLiveState = await prisma.vehicleLiveState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends VehicleLiveStateUpdateManyArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more VehicleLiveStates and returns the data updated in the database.
     * @param {VehicleLiveStateUpdateManyAndReturnArgs} args - Arguments to update many VehicleLiveStates.
     * @example
     * // Update many VehicleLiveStates
     * const vehicleLiveState = await prisma.vehicleLiveState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more VehicleLiveStates and only return the `vehicleId`
     * const vehicleLiveStateWithVehicleIdOnly = await prisma.vehicleLiveState.updateManyAndReturn({
     *   select: { vehicleId: true },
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
    updateManyAndReturn<T extends VehicleLiveStateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one VehicleLiveState.
     * @param {VehicleLiveStateUpsertArgs} args - Arguments to update or create a VehicleLiveState.
     * @example
     * // Update or create a VehicleLiveState
     * const vehicleLiveState = await prisma.vehicleLiveState.upsert({
     *   create: {
     *     // ... data to create a VehicleLiveState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VehicleLiveState we want to update
     *   }
     * })
     */
    upsert<T extends VehicleLiveStateUpsertArgs>(args: Prisma.SelectSubset<T, VehicleLiveStateUpsertArgs<ExtArgs>>): Prisma.Prisma__VehicleLiveStateClient<runtime.Types.Result.GetResult<Prisma.$VehicleLiveStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of VehicleLiveStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateCountArgs} args - Arguments to filter VehicleLiveStates to count.
     * @example
     * // Count the number of VehicleLiveStates
     * const count = await prisma.vehicleLiveState.count({
     *   where: {
     *     // ... the filter for the VehicleLiveStates we want to count
     *   }
     * })
    **/
    count<T extends VehicleLiveStateCountArgs>(args?: Prisma.Subset<T, VehicleLiveStateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VehicleLiveStateCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a VehicleLiveState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VehicleLiveStateAggregateArgs>(args: Prisma.Subset<T, VehicleLiveStateAggregateArgs>): Prisma.PrismaPromise<GetVehicleLiveStateAggregateType<T>>;
    /**
     * Group by VehicleLiveState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehicleLiveStateGroupByArgs} args - Group by arguments.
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
    groupBy<T extends VehicleLiveStateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VehicleLiveStateGroupByArgs['orderBy'];
    } : {
        orderBy?: VehicleLiveStateGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VehicleLiveStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVehicleLiveStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the VehicleLiveState model
     */
    readonly fields: VehicleLiveStateFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for VehicleLiveState.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__VehicleLiveStateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the VehicleLiveState model
 */
export interface VehicleLiveStateFieldRefs {
    readonly vehicleId: Prisma.FieldRef<"VehicleLiveState", 'String'>;
    readonly soc: Prisma.FieldRef<"VehicleLiveState", 'Int'>;
    readonly batteryTemp: Prisma.FieldRef<"VehicleLiveState", 'Float'>;
    readonly lastUpdated: Prisma.FieldRef<"VehicleLiveState", 'DateTime'>;
}
/**
 * VehicleLiveState findUnique
 */
export type VehicleLiveStateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleLiveState to fetch.
     */
    where: Prisma.VehicleLiveStateWhereUniqueInput;
};
/**
 * VehicleLiveState findUniqueOrThrow
 */
export type VehicleLiveStateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleLiveState to fetch.
     */
    where: Prisma.VehicleLiveStateWhereUniqueInput;
};
/**
 * VehicleLiveState findFirst
 */
export type VehicleLiveStateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleLiveState to fetch.
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleLiveStates to fetch.
     */
    orderBy?: Prisma.VehicleLiveStateOrderByWithRelationInput | Prisma.VehicleLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for VehicleLiveStates.
     */
    cursor?: Prisma.VehicleLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleLiveStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VehicleLiveStates.
     */
    distinct?: Prisma.VehicleLiveStateScalarFieldEnum | Prisma.VehicleLiveStateScalarFieldEnum[];
};
/**
 * VehicleLiveState findFirstOrThrow
 */
export type VehicleLiveStateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleLiveState to fetch.
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleLiveStates to fetch.
     */
    orderBy?: Prisma.VehicleLiveStateOrderByWithRelationInput | Prisma.VehicleLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for VehicleLiveStates.
     */
    cursor?: Prisma.VehicleLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleLiveStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of VehicleLiveStates.
     */
    distinct?: Prisma.VehicleLiveStateScalarFieldEnum | Prisma.VehicleLiveStateScalarFieldEnum[];
};
/**
 * VehicleLiveState findMany
 */
export type VehicleLiveStateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * Filter, which VehicleLiveStates to fetch.
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of VehicleLiveStates to fetch.
     */
    orderBy?: Prisma.VehicleLiveStateOrderByWithRelationInput | Prisma.VehicleLiveStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing VehicleLiveStates.
     */
    cursor?: Prisma.VehicleLiveStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` VehicleLiveStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` VehicleLiveStates.
     */
    skip?: number;
    distinct?: Prisma.VehicleLiveStateScalarFieldEnum | Prisma.VehicleLiveStateScalarFieldEnum[];
};
/**
 * VehicleLiveState create
 */
export type VehicleLiveStateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * The data needed to create a VehicleLiveState.
     */
    data: Prisma.XOR<Prisma.VehicleLiveStateCreateInput, Prisma.VehicleLiveStateUncheckedCreateInput>;
};
/**
 * VehicleLiveState createMany
 */
export type VehicleLiveStateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many VehicleLiveStates.
     */
    data: Prisma.VehicleLiveStateCreateManyInput | Prisma.VehicleLiveStateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * VehicleLiveState createManyAndReturn
 */
export type VehicleLiveStateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * The data used to create many VehicleLiveStates.
     */
    data: Prisma.VehicleLiveStateCreateManyInput | Prisma.VehicleLiveStateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * VehicleLiveState update
 */
export type VehicleLiveStateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * The data needed to update a VehicleLiveState.
     */
    data: Prisma.XOR<Prisma.VehicleLiveStateUpdateInput, Prisma.VehicleLiveStateUncheckedUpdateInput>;
    /**
     * Choose, which VehicleLiveState to update.
     */
    where: Prisma.VehicleLiveStateWhereUniqueInput;
};
/**
 * VehicleLiveState updateMany
 */
export type VehicleLiveStateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update VehicleLiveStates.
     */
    data: Prisma.XOR<Prisma.VehicleLiveStateUpdateManyMutationInput, Prisma.VehicleLiveStateUncheckedUpdateManyInput>;
    /**
     * Filter which VehicleLiveStates to update
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * Limit how many VehicleLiveStates to update.
     */
    limit?: number;
};
/**
 * VehicleLiveState updateManyAndReturn
 */
export type VehicleLiveStateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * The data used to update VehicleLiveStates.
     */
    data: Prisma.XOR<Prisma.VehicleLiveStateUpdateManyMutationInput, Prisma.VehicleLiveStateUncheckedUpdateManyInput>;
    /**
     * Filter which VehicleLiveStates to update
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * Limit how many VehicleLiveStates to update.
     */
    limit?: number;
};
/**
 * VehicleLiveState upsert
 */
export type VehicleLiveStateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * The filter to search for the VehicleLiveState to update in case it exists.
     */
    where: Prisma.VehicleLiveStateWhereUniqueInput;
    /**
     * In case the VehicleLiveState found by the `where` argument doesn't exist, create a new VehicleLiveState with this data.
     */
    create: Prisma.XOR<Prisma.VehicleLiveStateCreateInput, Prisma.VehicleLiveStateUncheckedCreateInput>;
    /**
     * In case the VehicleLiveState was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.VehicleLiveStateUpdateInput, Prisma.VehicleLiveStateUncheckedUpdateInput>;
};
/**
 * VehicleLiveState delete
 */
export type VehicleLiveStateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
    /**
     * Filter which VehicleLiveState to delete.
     */
    where: Prisma.VehicleLiveStateWhereUniqueInput;
};
/**
 * VehicleLiveState deleteMany
 */
export type VehicleLiveStateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which VehicleLiveStates to delete
     */
    where?: Prisma.VehicleLiveStateWhereInput;
    /**
     * Limit how many VehicleLiveStates to delete.
     */
    limit?: number;
};
/**
 * VehicleLiveState without action
 */
export type VehicleLiveStateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehicleLiveState
     */
    select?: Prisma.VehicleLiveStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the VehicleLiveState
     */
    omit?: Prisma.VehicleLiveStateOmit<ExtArgs> | null;
};
export {};
//# sourceMappingURL=VehicleLiveState.d.ts.map