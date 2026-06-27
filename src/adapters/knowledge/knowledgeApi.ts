import type { DataItem } from "../../types/dataItem.js";

export class KnowledgeApiError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = "KnowledgeApiError";
  }
}

export class KnowledgeApi {
  private readonly dataItemsUrl: URL;

  constructor(baseUrl: string) {
    this.dataItemsUrl = new URL("/api/data-items", baseUrl);
  }

  async createDataItem(dataItem: DataItem): Promise<void> {
    let response: Response;

    try {
      response = await fetch(this.dataItemsUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(dataItem),
      });
    } catch (error) {
      throw new KnowledgeApiError(
        `Unable to reach Raeve Knowledge Atlas at ${this.dataItemsUrl.origin}. Is it running?`,
        error,
      );
    }

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      const details = body ? ` Response body: ${body}` : "";
      throw new KnowledgeApiError(
        `Raeve Knowledge Atlas rejected the DataItem with HTTP ${response.status}.${details}`,
      );
    }
  }
}
