import { BrainAgent } from "./agents/brain/brainAgent.js";
import { createDiscordClient } from "./adapters/discord/client.js";
import { KnowledgeApi } from "./adapters/knowledge/knowledgeApi.js";
import { loadConfig } from "./core/config.js";
import { logger } from "./core/logger.js";
async function main() {
    const config = loadConfig();
    const knowledgeApi = new KnowledgeApi(config.KNOWLEDGE_API_URL);
    const brainAgent = new BrainAgent(knowledgeApi);
    const discordClient = createDiscordClient(config, brainAgent);
    logger.info("Starting Raeve Heart", {
        knowledgeApiUrl: config.KNOWLEDGE_API_URL,
        guildId: config.DISCORD_GUILD_ID,
        knowledgeChannelId: config.KNOWLEDGE_CHANNEL_ID,
    });
    await discordClient.login(config.DISCORD_TOKEN);
}
main().catch((error) => {
    const reason = error instanceof Error ? error.message : String(error);
    logger.error("Raeve Heart failed to start", { reason });
    process.exitCode = 1;
});
//# sourceMappingURL=index.js.map