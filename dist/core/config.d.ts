import "dotenv/config";
import { z } from "zod";
declare const envSchema: z.ZodObject<{
    DISCORD_TOKEN: z.ZodString;
    DISCORD_CLIENT_ID: z.ZodString;
    DISCORD_GUILD_ID: z.ZodString;
    KNOWLEDGE_CHANNEL_ID: z.ZodString;
    KNOWLEDGE_API_URL: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export type AppConfig = z.infer<typeof envSchema>;
export declare function loadConfig(): AppConfig;
export {};
//# sourceMappingURL=config.d.ts.map