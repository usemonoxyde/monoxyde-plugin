# Monoxyde

Monoxyde makes TikTok photo slideshows for your app and schedules them on your TikTok accounts. This plugin connects your AI assistant to your Monoxyde account, so you can ask for slideshows in plain words: your assistant picks a blueprint taken from a slideshow that already went viral, writes every slide, finds a photo for each one, and schedules the post.

It works with Claude (Claude Code, claude.ai, Claude Desktop), OpenAI (Codex, ChatGPT) and Grok Build. Everything you make shows up in the [Monoxyde web app](https://monoxyde.com) at once.

## What's inside

- **The Monoxyde MCP server**, hosted at `https://monoxyde.com/api/mcp`. You sign in with your Monoxyde account (OAuth); no API key is stored in this plugin.
- **Three skills** that teach your assistant the Monoxyde workflows:
  - `make-slideshows`: make slideshows for your app from viral blueprints and inspiration posts.
  - `schedule-week`: plan and schedule a week of posts across your connected TikTok accounts.
  - `repeat-winners`: see which posts did best and make new slideshows like them.

Things you can ask:

- "Add my app from its App Store link and make three slideshows from the best blueprints in its niche."
- "Make slide 2 shorter and swap its photo for something cosier."
- "Schedule it for tomorrow at 6pm on my TikTok account as a draft."
- "Which of my posts did best in the last 28 days? Make two more like it."

## Requirements

- A Monoxyde account with a paid plan. Every new slideshow counts toward your plan's monthly slideshows; changing one you already made does not.
- A TikTok account connected in the Monoxyde web app, for scheduling and posting. Monoxyde posts only to TikTok.
- An AI app that supports remote MCP servers with OAuth sign-in (all of the apps below do).

Slides are real photos with your text on top. Monoxyde does not generate images or video.

## Install

The first time your assistant calls a Monoxyde tool, it asks you to sign in to Monoxyde in your browser and approve access.

### Claude Code

```bash
claude plugin marketplace add usemonoxyde/monoxyde-plugin
claude plugin install monoxyde@monoxyde
```

Then start Claude Code, run `/mcp`, choose the Monoxyde server and sign in.

### Codex

```bash
codex plugin marketplace add usemonoxyde/monoxyde-plugin
codex plugin add monoxyde@monoxyde
```

Codex signs you in when it first connects to the server.

### Grok Build

Install **Monoxyde** from the [Grok Build Marketplace](https://cursor.com/marketplace) once it is listed there. Until then, a Teams or Enterprise admin can import this repository as a team marketplace under **Dashboard → Plugins & MCPs**.

In the Grok terminal app you can add the server on its own:

```bash
grok mcp add --transport http monoxyde https://monoxyde.com/api/mcp
```

### claude.ai and Claude Desktop (add by URL)

1. Open the [Connectors directory](https://claude.ai/customize/connectors).
2. Select **Add**, then **Add custom connector**.
3. Enter `https://monoxyde.com/api/mcp` and click **Continue**, then **Add**.
4. Click **Connect** and sign in to Monoxyde.

On Team and Enterprise plans, an Owner adds the connector under **Organization settings → Connectors**.

### ChatGPT (add by URL)

1. Go to [ChatGPT Plugins](https://chatgpt.com/plugins).
2. Select the plus button, then **Add custom MCP server**.
3. Enter the name `Monoxyde` and the URL `https://monoxyde.com/api/mcp`, choose OAuth, and continue.
4. Sign in to Monoxyde when asked.

Workspace policies may limit who can add custom servers.

### grok.com (add by URL)

1. Go to [grok.com/connectors](https://grok.com/connectors).
2. Click **New Connector**, then select **Custom**.
3. Enter `https://monoxyde.com/api/mcp` and sign in to Monoxyde.

## Privacy Policy

The plugin sends your requests to Monoxyde's MCP server and acts on your Monoxyde account: your products, image library, slideshows, connected TikTok accounts and posting calendar. Read how Monoxyde handles your data in the [Privacy Policy](https://monoxyde.com/privacy). The [Terms of Service](https://monoxyde.com/terms) apply to your use of Monoxyde.

## Support

Questions and problems: https://monoxyde.com/support/ or support@monoxyde.com

Documentation: [monoxyde.com/mcp](https://monoxyde.com/mcp/)

## License

[MIT](LICENSE)
