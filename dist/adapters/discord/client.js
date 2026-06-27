import { Client, Events, GatewayIntentBits } from "discord.js";
import { logger } from "../../core/logger.js";
export function createDiscordClient(config, brainAgent) {
    const client = new Client({
        intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
    });
    client.once(Events.ClientReady, (readyClient) => {
        logger.info("Raeve Heart connected to Discord", {
            botTag: readyClient.user.tag,
            knowledgeChannelId: config.KNOWLEDGE_CHANNEL_ID,
        });
    });
    client.on(Events.MessageCreate, async (message) => {
        if (message.author.bot) {
            return;
        }
        if (message.channelId !== config.KNOWLEDGE_CHANNEL_ID) {
            return;
        }
        try {
            const dataItem = await brainAgent.captureDiscordMessage(message);
            logger.info("Discord message captured into Raeve Knowledge Atlas Data Inbox", {
                messageId: message.id,
                channelId: message.channelId,
                contentType: dataItem.contentType,
            });
        }
        catch (error) {
            const reason = error instanceof Error ? error.message : String(error);
            logger.error("Failed to capture Discord message into Raeve Knowledge Atlas Data Inbox", {
                messageId: message.id,
                channelId: message.channelId,
                reason,
            });
        }
    });
    return client;
}
//# sourceMappingURL=client.js.map