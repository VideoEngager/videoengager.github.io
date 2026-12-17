// Paste as-is for one page. For a site-wide install, use a deferred script
// tag with data-auto-injected on each page. See README.md for setup.
(function () {
  'use strict';
  const config = {
    deploymentId: '0785627c-801b-4717-9386-3766e8719213',
    domain: 'mypurecloud.com.au',
    veEnv: 'dev.videoengager.com',
    tenantId: 'test_tenant',
    // The userscript generator enables this for the selected sites.
    autoInjected: false
  };
  if (document.currentScript?.hasAttribute('data-auto-injected')) config.autoInjected = true;
  const sdkUrl = 'https://cdn.videoengager.com/widget/v6.3.4/browser/main.umd.js';
  if (window !== window.top) return;
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount, { once: true });

  function mount () {
    const id = 've-genesys-demo';
    if (document.getElementById(id)) return;
    const host = document.createElement('div');
    host.id = id;
    host.className = 'cobrowse-masked';
    // Keep the Messenger launcher and open chat above the video. Modal dialogs
    // use the browser's top layer, so they work over either surface.
    host.style.cssText = 'all:initial!important;position:fixed!important;inset:0 auto auto 0!important;width:0!important;height:0!important;z-index:99999998!important;direction:ltr!important';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        *{box-sizing:border-box} [hidden]{display:none!important}
        section,dialog{font:14px/1.45 system-ui,sans-serif;letter-spacing:normal;color-scheme:light;text-align:left}
        button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;
          border:0;border-radius:12px;font:inherit;font-weight:600;color:white;background:#164ed5;padding:11px 16px}
        button:disabled{opacity:.65;cursor:wait} button:hover{filter:brightness(.93)}
        :focus-visible{outline:3px solid #4acfff;outline-offset:2px}
        #dock{position:fixed;bottom:16px;left:16px;display:flex;align-items:center;gap:6px;color:white;
          max-width:calc(100vw - 32px);border-radius:26px;background:#102f58;box-shadow:0 6px 28px #10274440}
        #launch{color:white;background:transparent;padding:14px 18px;border-radius:26px}
        #launch svg{color:#78eee1;width:20px;flex-shrink:0}
        #dock.full{inset:0;max-width:none;border-radius:0;background:#091729}
        #stage,#video,iframe{display:block;width:100%;height:100%;border:0}
        #bar{position:absolute;left:50%;transform:translateX(-50%);top:max(12px,env(safe-area-inset-top));
          display:flex;align-items:center;gap:8px;padding:6px 7px 6px 15px;border-radius:28px;
          background:#0b2039ed;box-shadow:0 2px 12px #0002;white-space:nowrap}
        #status{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis}
        #status::before{content:"";display:inline-block;width:8px;height:8px;margin-right:8px;border-radius:50%;background:#ffcb75}
        #status.live::before{background:#60e3be}
        #end,#min{background:#be2339;padding:7px 13px;border-radius:20px;font-size:13px}
        #min{background:#ffffff20;font-size:19px;line-height:1;width:32px;height:32px}
        #dock.floating{width:min(332px,100vw - 32px);border-radius:17px;overflow:hidden;
          height:min(465px,100dvh - 42px);flex-direction:column;gap:0;background:#0b2039}
        .floating #stage{display:flex;flex-direction:column;min-height:0;flex:1}
        .floating #video{flex:1;min-height:0}
        .floating #bar{position:static;transform:none;border-radius:0;cursor:move;touch-action:none;user-select:none;padding:8px 10px;box-shadow:none}
        .floating #status{flex:1}
        .minimized #stage{position:fixed;left:-200vw;top:0;visibility:hidden;pointer-events:none;width:300px;height:392px}
        #stop{background:#d2f9ef;color:#0e5148;margin:5px;padding:8px 13px;border-radius:24px;white-space:nowrap;font-size:13px}
        .floating #stop{margin:0;width:100%;border-radius:0}
        #note{position:fixed;bottom:80px;left:16px;width:max-content;max-width:min(370px,100vw - 32px);
          background:#102f58;color:white;padding:12px 16px;border-radius:14px;box-shadow:0 4px 22px #0002;overflow-wrap:anywhere}
        dialog{color:#112b4e;border:none;border-radius:22px;padding:28px;width:min(404px,100vw - 32px);
          max-height:calc(100dvh - 32px);overflow:auto;
          margin:auto;background:#fff;box-shadow:0 12px 72px #00102942}
        dialog::backdrop{background:#06162fad}
        dialog svg{color:#1053c4;background:#edf4ff;padding:11px;width:48px;height:48px;border-radius:15px}
        h2{font-size:23px;line-height:1.2;letter-spacing:-.6px;margin:15px 0 10px}
        p{font-size:15px;line-height:1.55;color:#41546c;margin:0}
        #destination{margin-top:14px;padding:12px;background:#edf4ff;color:#16427b;border-radius:10px;
          font-size:14px;overflow-wrap:anywhere;max-height:22dvh;overflow:auto}
        footer{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
        footer button{flex:auto} #decline{background:#edf2f8;color:#213e61}
        @media(max-width:560px){
          #dock.floating{width:min(252px,77vw);height:min(355px,56dvh)}
          #bar{max-width:calc(100vw - 12px)} #end{padding:7px 10px}
          #launch{padding:12px} #stop{padding:9px} .floating #bar{gap:4px}
          dialog{padding:22px}
        }
        @media(max-width:378px){#dock.floating,#dock.minimized{bottom:92px}}
      </style>
      <section aria-label="VideoEngager">
        <div id="dock">
          <button id="launch" type="button" disabled>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="2" y="5" width="13" height="14" rx="3"/><path d="M17 10l4-3q1-1 1 1v8q0 2-1 1l-4-3z"/></svg>
            <span>Loading video…</span>
          </button>
          <div id="stage" hidden>
            <div id="bar">
              <span id="status" role="status"></span>
              <button id="min" type="button" aria-label="Minimize video" title="Minimize video" hidden>−</button>
              <button id="end" type="button">End video</button>
            </div>
            <div id="video"></div>
          </div>
          <button id="stop" type="button" hidden>Stop sharing</button>
        </div>
        <div id="note" role="status" hidden></div>
        <dialog aria-labelledby="question" aria-describedby="explain destination">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path id="symbol"/>
          </svg>
          <h2 id="question"></h2>
          <p id="explain"></p>
          <p id="destination" dir="ltr" hidden></p>
          <footer>
            <button id="decline" type="button" autofocus>Decline</button>
            <button id="accept" type="button">Start sharing</button>
          </footer>
        </dialog>
      </section>`;
    document.body.append(host);
    const $ = selector => root.querySelector(selector);
    const dock = $('#dock');
    const launch = $('#launch');
    const end = $('#end');
    const stop = $('#stop');
    const bar = $('#bar');
    const video = $('#video');
    const dialog = $('dialog');
    const status = $('#status');
    let core, genesys, sharing, releasing, noteTimer;
    let minimized = false;
    let busy = true;
    let leaving = false;
    let moved = false;
    let blocked = false;

    function note (text, duration = 7000) {
      clearTimeout(noteTimer);
      $('#note').textContent = text;
      $('#note').hidden = !text;
      if (text && duration) noteTimer = setTimeout(() => note(''), duration);
    }

    function render () {
      const live = !!video.firstChild;
      const floating = live && !!sharing && !minimized;
      dock.className = !live ? '' : !sharing ? 'full' : minimized ? 'minimized' : 'floating';
      if (!live || !sharing) {
        dock.style.removeProperty('inset');
        moved = false;
      }
      $('#stage').hidden = !live;
      $('#min').hidden = !floating;
      bar.title = floating ? 'Drag to move video' : '';
      end.disabled = busy;
      stop.hidden = !sharing;
      launch.hidden = live && !minimized;
      launch.disabled = busy || !!releasing || blocked;
      let text = 'Start video call';
      if (busy) text = 'Connecting…';
      if (releasing) text = 'Ending video…';
      if (blocked) text = 'Video unavailable';
      if (minimized) text = 'Show video';
      $('#launch span').textContent = text;
    }

    // Moving, minimizing and restoring never remove the call iframe.
    function position (x, y) {
      const left = Math.max(0, Math.min(x, window.innerWidth - dock.offsetWidth));
      const top = Math.max(0, Math.min(y, window.innerHeight - dock.offsetHeight));
      dock.style.inset = top + 'px auto auto ' + left + 'px';
      moved = true;
    }
    const clamp = () => { if (moved) position(dock.offsetLeft, dock.offsetTop); };
    new window.ResizeObserver(clamp).observe(dock);
    window.addEventListener('resize', clamp);
    bar.onpointerdown = e => {
      if (!sharing || e.button !== 0 || e.target.closest('button')) return;
      const dx = e.clientX - dock.offsetLeft;
      const dy = e.clientY - dock.offsetTop;
      bar.setPointerCapture(e.pointerId);
      bar.onpointermove = e => {
        if (dock.classList.contains('floating')) position(e.clientX - dx, e.clientY - dy);
      };
    };
    bar.onlostpointercapture = () => { bar.onpointermove = null; };
    $('#min').onclick = () => {
      minimized = true;
      render();
      launch.focus({ preventScroll: true });
    };
    launch.onclick = () => {
      if (!minimized) return start();
      minimized = false;
      render();
      $('#min').focus({ preventScroll: true });
    };

    // Only suppress the duplicate native toast during a custom permission dialog.
    // The launcher, conversation, home screen and sharing toolbar remain available.
    const toastStyle = document.createElement('style');
    toastStyle.textContent = '#genesys-mxg-frame.genesys-mxg-toaster + ' +
      '#genesys-mxg-container-frame:not(.genesys-mxg-conversation):not(.genesys-mxg-homescreen)' +
      '{visibility:hidden!important;opacity:0!important;pointer-events:none!important;transition:none!important}';
    let toastTimer;
    let chatOpen = false;
    const command = (name, data = {}) => new Promise((resolve, reject) => {
      window.Genesys('command', 'CobrowseService.' + name, data, resolve, reject);
    });
    let subscribed = false;
    let serviceReady = false;
    let pending, expiry;
    const handled = new Set();

    function ask (icon, title, description, label, url = '') {
      $('#symbol').setAttribute('d', icon);
      $('#question').textContent = title;
      $('#explain').textContent = description;
      $('#destination').hidden = !url;
      $('#destination').textContent = url;
      // A pointer pressed on an old Allow button must not release onto a new one.
      const accept = $('#accept').cloneNode(false);
      accept.textContent = label;
      accept.onclick = () => {
        if (accept === $('#accept')) respond(true);
      };
      $('#accept').replaceWith(accept);
      dialog.showModal();
      dialog.scrollTop = $('#destination').scrollTop = 0;
    }
    function dismissOffer () {
      if (!pending) return;
      clearTimeout(expiry);
      pending = null;
      if (dialog.open) dialog.close();
    }
    function finishOffer (sessionId) {
      if (sessionId) handled.add(sessionId);
      if (sessionId && pending?.sessionId !== sessionId) return;
      dismissOffer();
    }
    async function verifyOffer (offer) {
      if (!serviceReady || offer.checking) return;
      offer.checking = true;
      try {
        const { joinCode, sessionId } = offer;
        const state = await command('offerState', { joinCode, sessionId });
        if (pending !== offer || sharing || leaving) return;
        const deadline = Number(state.timeout);
        if (state.offerState !== 'active' || (deadline > 0 && deadline <= Date.now())) {
          return finishOffer(sessionId);
        }
        if (deadline > Date.now()) expiry = setTimeout(() => finishOffer(sessionId), deadline - Date.now());
        ask('M5 3h14q3 0 3 3v9q0 3-3 3H5q-3 0-3-3V6q0-3 3-3M9 21h6m-3-3v3m0-7V7m-3 3 3-3 3 3',
          'Share this page with your agent?',
          'Your agent will see this page and can point things out. You can stop sharing at any time. Giving control requires separate permission.',
          'Start sharing');
      } catch {
        if (pending !== offer) return;
        dismissOffer();
        note('Could not check the sharing request. Ask your agent to send it again.');
      }
    }
    function onOffer (data) {
      if (!data?.sessionId || leaving) return;
      const { sessionId, sessionJoinToken: joinCode, type } = data;
      if (['OfferingRejected', 'OfferingExpired', 'OfferingAccepted'].includes(type)) return finishOffer(sessionId);
      if (type !== 'Offering' || !joinCode || sharing || handled.has(sessionId) || pending?.sessionId === sessionId) return;
      dismissOffer();
      pending = { sessionId, joinCode };
      verifyOffer(pending);
    }
    // Genesys keeps one outstanding request of each kind. Its commands use
    // the current stored URL, so never keep an older destination on screen.
    const requests = new Map();
    let activeRequest;
    function destination (value) {
      if (typeof value !== 'string' || !value.trim()) return '';
      try {
        const url = new URL(value, document.baseURI);
        if (/^https?:$/.test(url.protocol) && !url.username && !url.password) return url.href;
      } catch {}
      return '';
    }
    function showNextRequest () {
      if (activeRequest || !sharing || leaving || !requests.size) return;
      const next = requests.values().next().value;
      if (next.kind === 'Navigation' && !next.url) return;
      activeRequest = next;
      clearTimeout(toastTimer);
      document.head.append(toastStyle);
      if (activeRequest.kind === 'Control') {
        ask('M4 3l16 7-7 2-2 7zM13 12l7 8',
          'Allow your agent to control this page?',
          'Your agent can click links and buttons and type in fields. You can revoke control in the sharing toolbar at any time.',
          'Allow control');
      } else {
        ask('M14 3h7v7M21 3L10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
          'Open the page your agent suggested?',
          'This will replace the current page. Check the address before continuing. Sharing may resume on the new page.',
          'Open page', activeRequest.url);
      }
    }
    function clearRequest (kind) {
      if (kind) requests.delete(kind);
      else requests.clear();
      if (activeRequest && (!kind || activeRequest.kind === kind)) {
        activeRequest = null;
        // The native toast animates out after the SDK reports the decision.
        toastTimer = setTimeout(() => toastStyle.remove(), 600);
        dialog.close();
      }
      showNextRequest();
    }
    function requestPermission (kind, data) {
      if (!sharing || leaving || (data.sessionId && sharing.sessionId && data.sessionId !== sharing.sessionId)) return;
      const url = kind === 'Navigation' ? destination(data.url) : '';
      const existing = requests.get(kind);
      if (existing && existing.url === url && existing.original === data.url) return;
      const request = { kind, url, original: data.url };
      clearRequest(kind);
      requests.set(kind, request);
      if (kind === 'Navigation' && !url) {
        // Genesys stores the URL immediately after publishing the event.
        Promise.resolve().then(() => {
          if (requests.get(kind) !== request) return;
          note('The requested address is invalid. Navigation was blocked.');
          replyToRequest(request, false);
        });
      } else {
        showNextRequest();
      }
    }
    async function replyToRequest (request, allow) {
      const { kind, url, original } = request;
      if (request.sending || requests.get(kind) !== request || leaving || !sharing) return;
      request.sending = true;
      if (allow && kind === 'Navigation' && (!url || destination(original) !== url)) {
        allow = false;
        note('The destination changed. Ask the agent to send the link again.');
      }
      try {
        await command((allow ? 'accept' : 'decline') + kind);
      } catch {
        if (requests.get(kind) === request) note('Could not send your choice. Ask your agent to try again.');
      } finally {
        if (requests.get(kind) === request) clearRequest(kind);
      }
    }
    async function respond (accept) {
      if (activeRequest && dialog.open) return replyToRequest(activeRequest, accept);
      if (!pending || !dialog.open) return;
      const { joinCode, sessionId } = pending;
      finishOffer(sessionId);
      try {
        if (accept) {
          note('Connecting to your agent for sharing…');
          await command('acceptSession', { joinCode });
        } else {
          await command('declineSession', { joinCode, sessionId });
        }
      } catch {
        if (!sharing) note(accept ? 'Sharing could not start. Ask your agent for another invitation.' : 'The invitation could not be declined. Sharing did not start.');
      }
    }
    $('#decline').onclick = () => respond(false);
    dialog.oncancel = event => {
      event.preventDefault();
      respond(false);
    };

    function setSharing (session) {
      if (session && sharing && session.sessionId === sharing.sessionId) return;
      dismissOffer();
      clearRequest();
      note('');
      if (session?.sessionId) handled.add(session.sessionId);
      if (!session || !sharing) minimized = false;
      sharing = session;
      stop.disabled = false;
      render();
    }
    stop.onclick = async () => {
      stop.disabled = true;
      try {
        await command('stopSession');
      } catch {
        if (sharing) note('Use the Genesys sharing toolbar to stop sharing.');
      } finally {
        stop.disabled = false;
      }
    };

    function subscribe () {
      if (subscribed || typeof window.Genesys !== 'function') return;
      subscribed = true;
      const on = (event, handler) => window.Genesys('subscribe', event, e => handler(e?.data || {}));
      on('CobrowseService.ready', () => {
        serviceReady = true;
        if (pending) verifyOffer(pending);
      });
      on('MessagingService.cobrowseOffer', data => onOffer({ type: 'Offering', ...data }));
      for (const suffix of ['Accepted', 'Expired', 'Rejected']) {
        on('MessagingService.cobrowseOffer' + suffix, data => finishOffer(data.sessionId));
      }
      on('CobrowseService.sessionDeclined', data => finishOffer(data.sessionId));
      // Acceptance alone is not a connection. The same event fires on navigation recovery.
      on('CobrowseService.sessionStarted', data => setSharing(data));
      on('CobrowseService.sessionEnded', data => {
        if (sharing?.sessionId && data.sessionId && data.sessionId !== sharing.sessionId) return;
        setSharing(null);
      });
      on('CobrowseService.controlRequested', data => requestPermission('Control', data));
      on('CobrowseService.navigationRequested', data => requestPermission('Navigation', data));
      on('CobrowseService.controlGranted', () => {
        clearRequest('Control');
        if (sharing) note('Your agent has control. You can revoke it in the sharing toolbar.');
      });
      on('CobrowseService.controlRevoked', () => {
        // A withdrawn request can leave a stale native toast. Only close it
        // after Genesys has cleared the pending control flag.
        const withdrawn = activeRequest?.kind === 'Control' && !activeRequest.sending;
        clearRequest('Control');
        if (withdrawn) {
          Promise.resolve().then(() => {
            if (!activeRequest && document.querySelector('#genesys-mxg-frame.genesys-mxg-toaster')) {
              window.Genesys('command', 'Toaster.close', {}, () => {}, () => {});
            }
          });
        }
        if (sharing) note('Your agent is in view-only mode.');
      });
      on('CobrowseService.navigationGranted', () => clearRequest('Navigation'));
      on('CobrowseService.navigationDeclined', () => clearRequest('Navigation'));
      on('CobrowseService.paused', () => {
        clearRequest();
        if (sharing) note('Sharing paused. Your agent cannot see this page.', 0);
      });
      on('CobrowseService.unpaused', () => { if (sharing) note('Sharing resumed.'); });
      on('Messenger.opened', () => { chatOpen = true; });
      on('Messenger.closed', () => { chatOpen = false; });
    }

    function unlock () {
      if (!releasing) return;
      clearTimeout(releasing);
      releasing = null;
      render();
    }
    function reset () {
      minimized = false;
      status.classList.remove('live');
      // Core clears the old interaction ID in Genesys asynchronously.
      clearTimeout(releasing);
      releasing = setTimeout(unlock, core?.contactCenterInActiveInteraction ? 2500 : 300);
      render();
    }
    // Avoid rejoining a call after End video while Messenger is still updating.
    const endedKey = 've-demo-ended-' + config.deploymentId;
    // A cached page may predate a call started on another page in this tab.
    // This flag only triggers a fresh history check. Genesys supplies the ID.
    const activeKey = 've-demo-active-' + config.deploymentId;
    function rememberVideo (active) {
      if (!config.autoInjected) return;
      try {
        if (active) window.sessionStorage.setItem(activeKey, '1');
        else window.sessionStorage.removeItem(activeKey);
      } catch {}
    }
    function anotherPageHasVideo () {
      try { return window.sessionStorage.getItem(activeKey) === '1'; } catch { return false; }
    }
    function lastEnded () {
      try { return window.sessionStorage.getItem(endedKey); } catch { return null; }
    }
    function markEnded () {
      if (leaving || !core.activeInteractionId) return;
      try { window.sessionStorage.setItem(endedKey, core.activeInteractionId); } catch {}
    }
    // The child can post popupClosed from beforeunload before the host gets
    // pagehide. Core would treat this as a hang-up and clear the ID in Genesys.
    let unloadTimer;
    function beforeLeaving () {
      // Expire the guard if the visitor cancels navigation.
      clearTimeout(unloadTimer);
      unloadTimer = setTimeout(() => { unloadTimer = null; }, 1500);
    }
    window.addEventListener('message', event => {
      if ((!leaving && !unloadTimer) || event.data?.type !== 'popupClosed') return;
      const frame = video.querySelector('iframe');
      if (frame && event.source === frame.contentWindow && event.origin === new URL(frame.src).origin) {
        event.stopImmediatePropagation();
      }
    });

    let cachedVideo = false;
    window.addEventListener('pagehide', () => {
      leaving = true;
      cachedVideo = !!(core?.isCallOngoing || sharing);
      clearRequest();
      dismissOffer();
    });
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      clearTimeout(unloadTimer);
      unloadTimer = null;
      // A cached Core can still see the old iframe, and restoredSession is a
      // snapshot from initialization. Re-bootstrap only on a cached video return.
      if (config.autoInjected && (cachedVideo || anotherPageHasVideo())) {
        window.location.reload();
        return;
      }
      leaving = false;
      // A one-off injection would disappear on reload. Leave a surviving
      // iframe to resume itself and only attempt a missing video here.
      if (!blocked && !busy && !releasing && !core?.isCallOngoing) restoreVideo();
    });

    async function restoreVideo () {
      const previousId = genesys?.restoredSession?.veInteractionID?.trim();
      if (previousId && previousId !== '0' && previousId !== lastEnded() && core?.contactCenterInActiveInteraction) {
        await start(previousId);
      } else if (!leaving && !core?.isCallOngoing) {
        rememberVideo(false);
      }
    }

    async function start (previousId) {
      if (!core || busy || releasing || leaving || core.isCallOngoing) return;
      if (previousId && !core.contactCenterInActiveInteraction) return;
      const chatWasOpen = chatOpen;
      busy = true;
      status.textContent = previousId ? 'Rejoining…' : 'Waiting for agent';
      status.classList.remove('live');
      render();
      try {
        const callConfigs = { isPopup: false };
        if (previousId) callConfigs.interactionId = previousId;
        await core.startVideoEngagerInteraction({ bindToOrStartContactCenterInteraction: true, callConfigs });
      } catch (error) {
        note(previousId ? 'Could not rejoin the previous call. Start another call when ready.' : error?.message || 'Unable to start video.');
      } finally {
        busy = false;
        // Core can open a conversation to start video. Collapse that one
        // automatic opening only, preserving an already open chat.
        if (!chatWasOpen && chatOpen) window.Genesys('command', 'Messenger.close', {}, () => {}, () => {});
        render();
      }
    }
    end.onclick = async () => {
      busy = true;
      render();
      try {
        // Leave Web Messaging and any active co-browse session intact.
        await core.endVideoEngagerInteraction(false);
      } catch {
        note('Could not end video. Try again.');
      } finally {
        busy = false;
        render();
      }
    };

    async function initialize () {
      if (!window.isSecureContext || window.location.protocol === 'file:') throw new Error('Use an allowed HTTPS page or localhost.');
      if ('Genesys' in window) throw new Error('This page already has Genesys Messenger. Load only one deployment.');
      if (!window.VideoEngager) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = sdkUrl;
          script.onload = resolve;
          script.onerror = () => reject(new Error('Could not load VideoEngager. Check the network and page security policy.'));
          document.head.append(script);
        });
      }
      const { VideoEngagerCore, GenesysIntegration } = window.VideoEngager || {};
      if (!VideoEngagerCore || !GenesysIntegration) throw new Error('Incompatible VideoEngager library.');
      if ('Genesys' in window) throw new Error('This page already loaded Genesys Messenger.');
      core = new VideoEngagerCore({
        veEnv: config.veEnv, tenantId: config.tenantId, veHttps: true, enableVeIframeCommands: true
      });
      genesys = new GenesysIntegration({
        deploymentId: config.deploymentId, domain: config.domain, enableVideoEngagerRestoringSession: true
      });
      core.setUiCallbacks({
        createIframe (src) {
          const frame = document.createElement('iframe');
          frame.title = 'VideoEngager call';
          frame.allow = 'camera; microphone; autoplay; encrypted-media; fullscreen; picture-in-picture; display-capture';
          frame.src = src;
          video.hidden = false;
          video.replaceChildren(frame);
          window.addEventListener('beforeunload', beforeLeaving);
          if (!leaving) rememberVideo(true);
          render();
        },
        getIframeInstance: () => video.querySelector('iframe'),
        setIframeVisibility (visible) { video.hidden = !visible; },
        destroyIframe () {
          window.removeEventListener('beforeunload', beforeLeaving);
          video.replaceChildren();
          minimized = false;
          render();
        }
      });
      core.on('videoEngager:CallStarted', () => {
        status.textContent = 'Connected';
        status.classList.add('live');
      });
      core.on('videoEngager:CallEnded', () => {
        status.textContent = 'Call ended';
        status.classList.remove('live');
      });
      core.on('videoEngager:videoSessionEnd', () => {
        if (!leaving) {
          rememberVideo(false);
          markEnded();
          reset();
        }
      });
      core.on('integration:interactionIdUpdated', value => { if (!value) unlock(); });
      core.on('integration:sessionEnded', () => {
        dismissOffer();
        clearRequest();
        unlock();
      });
      core.on('integration:raw-message', message => {
        if (message?.eventType === 'CoBrowse') onOffer(message.coBrowse);
      });

      const observer = new window.MutationObserver(() => {
        subscribe();
        if (subscribed) observer.disconnect();
      });
      observer.observe(document.head, { childList: true });
      try {
        await core.setContactCenterIntegration(genesys);
        subscribe();
      } finally {
        observer.disconnect();
      }
      if (genesys.deploymentConfig?.headlessMode?.enabled) throw new Error('This demo needs the native Genesys sharing toolbar.');
      const cb = genesys.deploymentConfig?.cobrowse;
      if (cb && (!cb.enabled || (Array.isArray(cb.channels) && !cb.channels.some(c => /messag/i.test(c))))) {
        note('Enable co-browse for Web Messaging in this deployment.');
      }
      busy = false;
      render();
      await restoreVideo();
    }
    initialize().catch(error => {
      busy = false;
      blocked = true;
      render();
      note(error?.message || 'Check the deployment, allowed domains and page security policy.', 0);
    });
  }
})();
