import type { Message } from "discord.js";
import type { KnowledgeApi } from "../../adapters/knowledge/knowledgeApi.js";
import type { DataItem } from "../../types/dataItem.js";
export declare class BrainAgent {
    private readonly knowledgeApi;
    constructor(knowledgeApi: KnowledgeApi);
    captureDiscordMessage(message: Message): Promise<DataItem>;
}
//# sourceMappingURL=brainAgent.d.ts.map