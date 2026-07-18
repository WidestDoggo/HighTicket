# Closing Room — Discord provisioning

Creates the server's roles, categories, and channels from `structure.json`,
with visibility and posting permissions applied. Idempotent: anything that
already exists by name is skipped, so re-running after editing the config is
safe.

## One-time setup (human steps)

1. Create an application at https://discord.com/developers/applications,
   add a **Bot**, and copy its token.
2. Invite the bot to your server with Administrator permission:
   `https://discord.com/oauth2/authorize?client_id=YOUR_APP_ID&scope=bot&permissions=8`
3. `cp .env.example .env` and fill in `DISCORD_TOKEN` and `GUILD_ID`.
4. Run it:

```sh
npm install
npm run setup
```

## What it creates

- **Roles:** Coach, Lifetime, Member (Whop assigns Member/Lifetime on purchase)
- **START HERE** — welcome, start-here, rules (public, coach-post-only)
- **COMMUNITY** — introductions, general, wins, lifetime-lounge (Lifetime only)
- **COACHING** — ask-a-coach, call-reviews, accountability
- **LIBRARY** — frameworks, scripts, recordings (coach-post-only)
- **CALLS** — Weekly Coaching Call (voice)

Members-only channels are hidden from `@everyone` and visible to the roles
listed in their `visibleTo`. After running, connect Whop's Discord integration
so purchases map to the Member / Lifetime roles.
