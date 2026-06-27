# Raeve Bot

Raeve Bot is the Discord Adapter for Raeve Heart. It listens to one Discord knowledge inbox channel and forwards captured messages to the Raeve Knowledge Atlas Data Inbox through `POST /api/data-items`.

It does not create Planets, run AI classification, or expose slash commands.

## 1. Installation

```bash
npm install
```

## 2. Configuration du `.env`

Copy the example file:

```bash
cp .env.example .env
```

Fill these variables:

```bash
DISCORD_TOKEN=
DISCORD_CLIENT_ID=
DISCORD_GUILD_ID=
KNOWLEDGE_CHANNEL_ID=
KNOWLEDGE_API_URL=http://localhost:3000
```

Keep `DISCORD_TOKEN` private. The bot never logs it.

## 3. Création du bot Discord

1. Open the Discord Developer Portal.
2. Create a new application.
3. Add a bot to the application.
4. Copy the bot token into `DISCORD_TOKEN`.
5. Copy the application ID into `DISCORD_CLIENT_ID`.

## 4. Activation Message Content Intent

In the Discord Developer Portal, open the bot settings and enable:

- Message Content Intent
- Server Members Intent is not required for this MVP.
- Presence Intent is not required for this MVP.

## 5. Invitation du bot sur le serveur

Use an OAuth2 invite URL with the `bot` scope and these bot permissions:

- View Channels
- Read Message History
- Send Messages is optional for this MVP.

Invite the bot to the server, then copy the server ID into `DISCORD_GUILD_ID`.

Create or choose the Discord channel used as `knowledge-inbox`, then copy its channel ID into `KNOWLEDGE_CHANNEL_ID`.

## 6. Lancement de Raeve Knowledge Atlas

Start Raeve Knowledge Atlas separately and make sure it is reachable at:

```text
http://localhost:3000
```

The bot sends DataItems to:

```text
POST http://localhost:3000/api/data-items
```

If Atlas is not running, Raeve Heart logs a clear error and keeps listening for the next Discord message.

## 7. Lancement de Raeve Heart

Development mode:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## 8. Test

1. Start Raeve Knowledge Atlas.
2. Start Raeve Heart with `npm run dev`.
3. Post a message in the configured `knowledge-inbox` Discord channel.
4. Check the Raeve Knowledge Atlas Inbox.

Expected behavior:

- messages from other channels are ignored;
- bot messages are ignored;
- each accepted Discord message becomes a `DataItem`;
- the `DataItem` has `sourceType = "discord"` and `status = "raw"`;
- links, images, videos, files, mixed content, and notes are classified with simple rules.
