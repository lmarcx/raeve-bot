import type { DataItem } from "../../types/dataItem.js";
export declare class KnowledgeApiError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
export declare class KnowledgeApi {
    private readonly dataItemsUrl;
    constructor(baseUrl: string);
    createDataItem(dataItem: DataItem): Promise<void>;
}
//# sourceMappingURL=knowledgeApi.d.ts.map