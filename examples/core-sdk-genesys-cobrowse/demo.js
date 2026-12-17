// Page controls only. The reusable integration is entirely in snippet.js.
(function () {
  'use strict';

  const get = id => document.getElementById(id);
  const form = get('appointment');
  const params = new URLSearchParams(window.location.search);
  const choices = new URLSearchParams();
  for (const name of ['topic', 'day', 'time']) {
    // Only display values that exist in the sample form.
    const field = form.elements.namedItem(name);
    const value = params.get(name);
    if ([...(field.options || field)].some(option => option.value === value)) field.value = value;
    choices.set(name, field.value);
  }
  if (params.get('step') === 'review') {
    form.hidden = true;
    get('chosen-topic').textContent = get('topic').selectedOptions[0].textContent;
    get('chosen-day').textContent = choices.get('day');
    get('chosen-time').textContent = choices.get('time');
    get('edit').href = 'index.html?' + choices;
    get('review').hidden = false;
  }

  const installer = get('installer');
  const format = get('format');
  const bookmark = get('bookmark');
  const hosts = get('hosts');
  const source = get('source');
  const copy = get('copy');
  const result = get('result');
  const scriptUrl = document.querySelector('script[data-auto-injected]').src;
  let snippet = '';

  function userscript () {
    const sites = [...new Set(hosts.value.toLowerCase().split(/[\s,]+/).filter(Boolean))];
    if (!sites.length) return '';
    const hostname = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
    if (sites.some(site => site.length > 253 || !hostname.test(site))) {
      result.textContent = 'Use exact hostnames without protocols, paths or wildcards.';
      return '';
    }
    return [
      '// ==UserScript==',
      '// @name         VideoEngager + Genesys co-browse demo',
      '// @namespace    https://dev.videoengager.com/',
      '// @version      2.2.0',
      '// @description  Load the VideoEngager video and co-browse demo on selected HTTPS pages.',
      ...sites.map(site => '// @match        https://' + site + '/*'),
      '// @grant        none',
      '// @sandbox      raw',
      '// @run-at       document-idle',
      '// @noframes',
      '// ==/UserScript==',
      '',
      snippet.replace('autoInjected: false', 'autoInjected: true')
    ].join('\n');
  }

  function update () {
    const mode = format.value;
    result.textContent = '';
    get('sites').hidden = mode !== 'userscript';
    bookmark.hidden = mode !== 'snippet' || !snippet;
    if (mode === 'embed') {
      copy.textContent = 'Copy script tag';
      get('instructions').textContent = 'Include this tag once per page. The script URL must be reachable from the site. Back and Forward may reload a cached video page to reconnect.';
      source.value = '<script defer src="' + scriptUrl + '" data-auto-injected></script>';
    } else if (mode === 'userscript') {
      copy.textContent = 'Copy userscript';
      get('instructions').textContent = 'Paste into a new Tampermonkey script, save and reload a listed site. Back and Forward may reload a cached video page to reconnect.';
      source.value = snippet ? userscript() : '';
    } else {
      copy.textContent = 'Copy snippet';
      get('instructions').textContent = 'Run the code in DevTools, or drag the video demo link to your bookmarks bar and click it on the test page. Repeat after a full page load.';
      source.value = snippet;
    }
    copy.disabled = !source.value;
  }

  get('install').onclick = async () => {
    update();
    installer.showModal();
    if (snippet) return;
    try {
      const response = await fetch(scriptUrl);
      if (!response.ok) throw new Error('Snippet unavailable');
      snippet = (await response.text()).trim();
      bookmark.href = 'javascript:' + encodeURIComponent(snippet);
      update();
    } catch {
      result.textContent = 'Could not read snippet.js. Serve the example over HTTPS or localhost, or open View source to copy the file.';
    }
  };
  format.onchange = hosts.oninput = update;
  bookmark.onclick = event => {
    event.preventDefault();
    result.textContent = 'Drag this link to your bookmarks bar to save the demo.';
  };
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(source.value);
      result.textContent = 'Copied to clipboard.';
    } catch {
      source.focus();
      source.select();
      result.textContent = 'The code is selected. Press Ctrl+C or ⌘C to copy it.';
    }
  };
})();
