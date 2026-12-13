# optchat-avatars

Free avatars for Slack bots: Jarvis (general assistant), Dara (health/dental product), Nexo (developer tooling) and Forja (agent harness and tools).
Each avatar is a hand-written SVG with a 512×512 PNG rendered from it. They were made for the multi-bot mode of
[pi-optchat](https://github.com/lennix1337/pi-optchat), but any Slack app or chat bot can use them.

| Jarvis | Dara | Nexo | Forja |
|---|---|---|---|
| <img src="jarvis.png" width="128"> | <img src="dara.png" width="128"> | <img src="nexo.png" width="128"> | <img src="forja.png" width="128"> |

## Use in Slack

Slack shows a custom name and icon on a message when the app has the `chat:write.customize` scope and the
`chat.postMessage` call sets `username` and `icon_url`. Point `icon_url` at the raw PNG:

```
https://raw.githubusercontent.com/lennix1337/optchat-avatars/main/<name>.png
```

Example:

```bash
curl -s https://slack.com/api/chat.postMessage \
  -H "Authorization: Bearer $SLACK_BOT_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"channel":"C0123456789","text":"Hello!","username":"Nexo","icon_url":"https://raw.githubusercontent.com/lennix1337/optchat-avatars/main/nexo.png"}'
```

## Use in pi-optchat

Give each bot in the profile's `bots` config a `name` and an `icon` (an HTTPS URL or a `:emoji:`). The coordinator
takes the same fields under `slack.persona`. See the pi-optchat README, section on bots, for the full config.

```json
{ "name": "Nexo", "icon": "https://raw.githubusercontent.com/lennix1337/optchat-avatars/main/nexo.png" }
```

Pin a commit instead of `main` in the URL if you want the image never to change.

## Edit or add an avatar

1. Edit or add `<name>.svg` (viewBox `0 0 512 512`, rounded square background, no external fonts or images).
2. Render the PNGs: `npm install` once, then `npm run render`. It writes `<name>.png` at 512×512 for every SVG.
3. Commit the SVG and the PNG together.

## License

MIT. Use, change and redistribute freely.
