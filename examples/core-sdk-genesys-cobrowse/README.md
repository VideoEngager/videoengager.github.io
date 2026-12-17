# Video and co-browse with Genesys Messenger

[Open the demo](./index.html) to try an inbound VideoEngager call with native Genesys Messenger co-browse. [snippet.js](./snippet.js) is the whole integration. The sample appointment form and **Get snippet** installer are separate, so you can reuse the integration without the demo UI.

## Try the flow

Serve the repository over HTTPS or run `npm start` from its root after installing dependencies. Open [the local example](http://localhost:8080/examples/core-sdk-genesys-cobrowse/). Use a test agent who can receive the inbound interaction.

1. Select **Start video call**. The video fills the page while the Messenger launcher stays available.
2. Have the agent send a co-browse offer. Choose **Start sharing** in the page dialog without opening chat. Once sharing connects, drag the video by its header or minimize it.
3. Have the agent request control, then change the appointment together. Control and agent navigation have separate prompts. Escape declines a prompt. Use the Genesys toolbar to revoke control.
4. Select **Review appointment** for a full page load. Try **Edit appointment**, Back and Forward. Check that the same video interaction rejoins. The form only changes the URL and makes no booking.
5. **End video** leaves chat and any active sharing session available. Stop sharing separately. Reload and check that the ended video stays closed.

### Checking the agent view on localhost

The agent should see the blue guide and the appointment form with the same layout as the visitor. The demo embeds its CSS in `index.html` so the agent view can render it without fetching a file from the visitor’s localhost. On other sites, [Genesys needs access to linked stylesheets](https://community.genesys.com/discussion/web-messenger-co-browse-issue). The snippet leaves the host page’s styles alone.

## Reuse the snippet

On a test site you control, select **Get snippet** and choose a method.

- **JavaScript snippet** — Run it in DevTools or drag the bookmarklet to your bookmarks bar. Repeat after a full navigation.
- **Website script tag** — Load the script once on each page. To self-host, copy `snippet.js` to your site and adjust the path below.
- **Tampermonkey userscript** — Enter exact HTTPS hostnames, one per line. Save the generated code in Tampermonkey and reload a matching page.

```html
<script defer src="/assets/snippet.js" data-auto-injected></script>
```

Use pages that allow the SDK scripts, frames and connections and do not already load Messenger. The snippet runs in the top page. Installing it there does not give it access to a cross-origin iframe. Test navigation on the same origin with the same Messenger deployment.

## Configuration and restoration

The defaults in [snippet.js](./snippet.js) use Core SDK 6.3.4, `dev.videoengager.com`, tenant `test_tenant`, region `mypurecloud.com.au` and deployment `0785627c-801b-4717-9386-3766e8719213`. For your own setup, use a Messenger deployment that allows your site, routes Web Messaging to a VideoEngager agent and enables co-browse, control and navigation. Keep the native toolbar enabled and Messenger auto-start off.

The Genesys integration uses `enableVideoEngagerRestoringSession: true`. After initialization, the snippet checks for an active conversation and passes `genesys.restoredSession.veInteractionID` as `callConfigs.interactionId` when rejoining. It skips missing, zero and locally ended IDs. The script tag and userscript can reload a cached page once on Back or Forward to refresh the session. Save unfinished form edits before trying this on another site.
