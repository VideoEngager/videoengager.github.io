<!-- Generated from demos.json by scripts/build-llms.mjs. Do not edit by hand: edit demos.json and run `npm run build:llms`. -->
# VideoEngager demos and examples

Video, screen share and co-browse (web, iOS, Android) for contact centers on Genesys Cloud, Salesforce and other platforms via the Core SDK.

Browse them all at **https://videoengager.github.io**. For AI coding assistants there is a machine-readable index at [llms.txt](https://videoengager.github.io/llms.txt).

## Docs
- [Core SDK overview](https://videoengager.github.io/videoengager.widget/#/core/README): visitor-side integration, start here
- [Core SDK methods](https://videoengager.github.io/videoengager.widget/#/core/api-reference/methods)
- [Core SDK events](https://videoengager.github.io/videoengager.widget/#/core/api-reference/events)
- [Core SDK configuration](https://videoengager.github.io/videoengager.widget/#/core/api-reference/configuration)
- [Genesys authenticated Messenger (beta)](https://videoengager.github.io/videoengager.widget/#/core/genesys-authenticated-messenger)
- [API reference](https://api.videoengager.com): REST API, sessions, scheduling
- [Help center](https://help.videoengager.com): setup guides, supported browsers

## Start here
- [Click to Video](https://videoengager.github.io/examples/genesys-messenger-integration/index.html?env=prod) — Full messenger integration example. ([README](examples/genesys-messenger-integration/README.md))
- [Kiosk Demo](https://videoengager.github.io/examples/kiosk-prod-ready-custom-design/index.html) — Production-ready kiosk with configurable waiting room. ([README](examples/kiosk-prod-ready-custom-design/README.md))
- [Core SDK Quick Start — Genesys Cloud](https://videoengager.github.io/examples/core-sdk-genesys-quickstart/index.html?env=production) — Single-page quick start: start a video call with a Genesys Cloud agent and follow every SDK event in a live log. Configure any tenant and Messenger deployment through the URL. ([README](examples/core-sdk-genesys-quickstart/README.md))
- [Schedule a Meeting](https://videoengager.github.io/examples/schedules/callwiz4.html) — Two-page scheduling wizard that lets agents configure branding, collect customer details, and generate a meeting link and calendar invite with timezone support. ([README](examples/schedules/README.md))

## Integrations: Genesys
- [Authenticated Genesys Messenger — Redirect](https://videoengager.github.io/examples/genesys-messenger-authenticated/visitor-sdk/index.html) — Visitor SDK integration with Genesys authenticated Messenger and Okta redirect login. ([README](examples/genesys-messenger-authenticated/visitor-sdk/README.md))
- [Authenticated Genesys Messenger — Popup](https://videoengager.github.io/examples/genesys-messenger-authenticated/visitor-sdk-popup/index.html) — Visitor SDK integration with Genesys authenticated Messenger and Okta popup login. ([README](examples/genesys-messenger-authenticated/visitor-sdk-popup/README.md))
- [Genesys Messenger UMD](https://videoengager.github.io/examples/messaging/) — Custom deployment selector implementation. ([README](examples/messaging/README.md))
- [App Foundry Version](https://videoengager.github.io/examples/genesys-selector-demo-for-app-foundry.html) — Selector optimized for Genesys AppFoundry.
- [Genesys Node Scheduling](https://videoengager.github.io/examples/genesys-node-demonstration) — Schedule video meetings and callbacks while keeping PII on your servers. ([README](examples/genesys-node-demonstration/README.md))
- [Genesys Schedule API Demo](https://videoengager.github.io/examples/genesys-schedule-api-demo/index.html) — Genesys schedule CRUD demonstration. ([README](examples/genesys-schedule-api-demo/README.md))
- [Core SDK Multilingual — Genesys Cloud](https://videoengager.github.io/examples/core-sdk-multilingual/index.html?env=production) — The Core SDK Quick Start with a language picker: the visitor's video UI opens in the chosen language. Languages come from the localization CSV; the language is passed per call as callConfigs.lang (Core SDK 6.2.7). ([README](examples/core-sdk-multilingual/README.md))
- [Core SDK Video and Co-browse — Genesys Cloud](https://videoengager.github.io/examples/core-sdk-genesys-cobrowse/index.html) — Start an inbound video call with Genesys Messenger, share a sample form and approve control or navigation requests. Copy the snippet or generate a userscript to try it on your own site. ([README](examples/core-sdk-genesys-cobrowse/README.md))

## API Usage: Interactions
- [Agent Interactions](https://videoengager.github.io/examples/agent-interactions-demo-gui.html) — Agent-facing interface: accept/reject, mute/unmute, more.
- [External Interactions](https://videoengager.github.io/examples/external-interactions-demo-gui.html) — Customer-facing interaction flows.
- [Single Button](https://videoengager.github.io/examples/single-button-genesys-demo.html) — Minimalist one-click call start.
- [Single Button + Chat](https://videoengager.github.io/examples/single-button-genesys-demo.html?enableChat=true) — One-click with integrated chat.
- [Outbound Interaction — Impersonate Auth](https://videoengager.github.io/examples/videoengager-outbound-demo/public/outbound-demo.html) — Partner API Key impersonate auth to a bearer token, then create an OUTBOUND interaction via the REST API and load the agent + visitor join views. ([README](examples/videoengager-outbound-demo/README.md))

## Scheduling Suite
- [Scheduling — Create API](https://videoengager.github.io/examples/create-schedule-api-demonstration/index.html) — Create schedules with the scheduling API. ([README](examples/create-schedule-api-demonstration/README.md))
- [Scheduling — API Demonstration](https://videoengager.github.io/examples/schedules-api-demonstration/index.html) — Explore scheduling API functionality. ([README](examples/schedules-api-demonstration/README.md))
- [Scheduling — General Demo](https://videoengager.github.io/examples/schedules/index.html) — Practical scheduling API demo. ([README](examples/schedules/README.md))
- [Schedule Verification](https://videoengager.github.io/examples/scheduleVerification/index.html) — Advanced schedule validation.

## Kiosk
- [Kiosk Mode](https://videoengager.github.io/examples/kiosk-new/messenger/index.html) — Public terminal implementation.
- [Kiosk Video Demo](https://videoengager.github.io/examples/kiosk-new-messenger/index.html) — Showcase of a kiosk UI.
- [Kiosk — Production Ready](https://videoengager.github.io/examples/kiosk-production-ready/index.html) — Production-ready kiosk implementation. ([README](examples/kiosk-production-ready/README.md))
- [VideoEngager Core Kiosk](https://videoengager.github.io/examples/kiosk-core/configurator.html) — Configure a vanilla JavaScript kiosk with Genesys Messenger, optional authentication, waiting screens, chat and post-call surveys. ([README](examples/kiosk-core/README.md))

## Co-browsing
- [Standalone Co-browsing](https://videoengager.github.io/examples/standaloneCobrowse/index.html) — Independent co-browsing implementation.
- [Simple Co-browsing](https://videoengager.github.io/examples/simpleCobrowse/index.html) — Minimal co-browsing example.

## Agent SDK
- [Agent SDK — Genesys Demo](https://videoengager.github.io/examples/agent-sdk-genesys/index.html) — Minimal Agent SDK demo with Genesys Cloud auth. Incoming SmartVideo calls open a floating video window automatically. ([README](examples/agent-sdk-genesys/README.md))
- [VideoEngager Agent SDK Demo](https://videoengager.github.io/examples/ve-agent-sdk-demo/index.html) — Comprehensive Agent SDK demonstration. ([README](examples/ve-agent-sdk-demo/README.md))
- [Simple Agent SDK Demo](https://videoengager.github.io/examples/simple-ve-agent-sdk-demo/index.html) — Simple Agent SDK demo. ([README](examples/simple-ve-agent-sdk-demo/README.md))
- [Agent SDK React Example](https://videoengager.github.io/examples/agent-sdk-react/dist/index.html) — React-based demonstration of the VideoEngager Agent SDK, showcasing how to build agent-facing applications with modern UI components and seamless video interaction capabilities. ([README](examples/agent-sdk-react/README.md))

## Standalone Mode
- [VideoEngager (Standalone) demo](https://videoengager.github.io/examples/videoengager-standalone/index.html) — Demonstration of VideoEngager inbound calls without relying on external Contact Center Solutions. ([README](examples/videoengager-standalone/README.md))

## Samples & Templates
- [Clean Example](https://videoengager.github.io/examples/clean/index.html) — Minimal implementation template.
- [Selector with Callback](https://videoengager.github.io/examples/genesys-selector-wtih-callback.html) — Advanced selector with callback handling.
- [Sales Demo](https://videoengager.github.io/examples/sales/index.html) — Sales-focused implementation.

## Integration Demo
- [VideoEngager React Demo Hub](https://videoengager.github.io/examples/ve-core-npm-demo/dist/index.html) — Comprehensive command center for testing VideoEngager video chat sessions with Genesys Cloud. Features multiple integration modes (inline/popup), industry-specific context presets, real-time chat, and full video controls. ([README](examples/ve-core-npm-demo/README.md))
- [VideoEngager Core SDK Demo](https://videoengager.github.io/examples/ve-core-vanilla-js/index.html) — Vanilla-based demonstration of VideoEngager Core SDK, show casing how to build customer-facing application, collecting customer information. ([README](examples/ve-core-vanilla-js/README.md))

## Customer Entry Points
- [Join by PIN](https://videoengager.github.io/examples/joinbypin/index.html) — Customer-facing PIN entry page with reCAPTCHA protection. Includes companion Tampermonkey script for floating join button on any website. ([README](examples/joinbypin/README.md))

## Legacy and other
- [Scheduling (Legacy Example)](https://videoengager.github.io/examples/schedule_example.html) — Legacy scheduling example.

## Adding an example

1. Put it under `examples/<name>/` with an `index.html` and a `README.md` (setup and configuration).
2. Add an entry to `demos.json` (`title`, `href`, `desc`, `category`, `tags`, optional `featured`).
3. Run `npm run build:llms` and commit `demos.json`, `llms.txt` and `README.md` together.

Repository: https://github.com/VideoEngager/videoengager.github.io
