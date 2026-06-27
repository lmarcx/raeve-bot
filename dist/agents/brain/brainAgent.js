import { classifyDiscordMessage, mapDiscordAttachments } from "../../adapters/discord/contentClassifier.js";
function getDiscordMessageUrl(message) {
    const guildId = message.guildId ?? "@me";
    return `https://discord.com/channels/${guildId}/${message.channelId}/${message.id}`;
}
function createTitle(content) {
    const firstLine = content
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find(Boolean);
    if (!firstLine) {
        return "Discord capture";
    }
    return firstLine.length > 80 ? `${firstLine.slice(0, 77)}...` : firstLine;
}
function createRawContent(message) {
    const attachments = mapDiscordAttachments(message);
    const parts = [message.content.trim()];
    if (attachments.length > 0) {
        parts.push(`Attachments:\n${JSON.stringify(attachments, null, 2)}`);
    }
    return parts.filter(Boolean).join("\n\n");
}
export class BrainAgent {
    knowledgeApi;
    constructor(knowledgeApi) {
        this.knowledgeApi = knowledgeApi;
    }
    async captureDiscordMessage(message) {
        const attachments = mapDiscordAttachments(message);
        const dataItem = {
            sourceType: "discord",
            contentType: classifyDiscordMessage(message),
            rawContent: createRawContent(message),
            sourceUrl: getDiscordMessageUrl(message),
            title: createTitle(message.content),
            status: "raw",
            metadata: {
                discord: {
                    messageId: message.id,
                    channelId: message.channelId,
                    guildId: message.guildId,
                    authorId: message.author.id,
                    authorUsername: message.author.username,
                    createdAt: message.createdAt.toISOString(),
                    attachments,
                },
            },
        };
        await this.knowledgeApi.createDataItem(dataItem);
        return dataItem;
    }
}
//# sourceMappingURL=brainAgent.js.map