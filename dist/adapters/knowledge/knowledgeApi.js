export class KnowledgeApiError extends Error {
    cause;
    constructor(message, cause) {
        super(message);
        this.cause = cause;
        this.name = "KnowledgeApiError";
    }
}
export class KnowledgeApi {
    dataItemsUrl;
    constructor(baseUrl) {
        this.dataItemsUrl = new URL("/api/data-items", baseUrl);
    }
    async createDataItem(dataItem) {
        let response;
        try {
            response = await fetch(this.dataItemsUrl, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify(dataItem),
            });
        }
        catch (error) {
            throw new KnowledgeApiError(`Unable to reach Raeve Knowledge Atlas at ${this.dataItemsUrl.origin}. Is it running?`, error);
        }
        if (!response.ok) {
            const body = await response.text().catch(() => "");
            const details = body ? ` Response body: ${body}` : "";
            throw new KnowledgeApiError(`Raeve Knowledge Atlas rejected the DataItem with HTTP ${response.status}.${details}`);
        }
    }
}
//# sourceMappingURL=knowledgeApi.js.map