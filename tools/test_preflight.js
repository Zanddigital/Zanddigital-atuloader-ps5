// Verify both supported browser transports detect an active elfldr before Wobkot starts.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('frontend/preflight.js', 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));

function setup(options = {}) {
  const panel = { hidden: false };
  const message = { textContent: '' };
  const button = {
    hidden: true, disabled: false, handler: null,
    addEventListener(event, handler) {
      assert.equal(event, 'click');
      this.handler = handler;
    },
  };
  const scripts = [];

  function MockXHR() {
    this.status = 0;
    this.open = (method, url, async) => {
      assert.equal(method, 'GET');
      assert.match(url, /^http:\/\/127\.0\.0\.1:9021\//);
      assert.equal(async, true);
    };
    this.send = () => queueMicrotask(() => {
      if (options.xhrActive) {
        this.status = 200;
        this.onload();
      } else {
        this.onerror();
      }
    });
  }

  const sandbox = {
    AbortController,
    XMLHttpRequest: MockXHR,
    Date,
    setTimeout,
    clearTimeout,
    fetch: async (url, init) => {
      assert.match(url, /^http:\/\/127\.0\.0\.1:9021\//);
      assert.equal(init.mode, 'no-cors');
      assert.equal(init.cache, 'no-store');
      if (options.fetchActive) return { type: 'opaque' };
      throw new TypeError('Connection refused');
    },
    document: {
      getElementById(id) {
        return {
          'preflight-panel': panel,
          'preflight-message': message,
          'preflight-continue': button,
        }[id];
      },
      createElement(tag) {
        assert.equal(tag, 'script');
        return { src: '', type: '', async: true, onload: null, onerror: null };
      },
      body: {
        appendChild(script) {
          scripts.push({ src: script.src, type: script.type, async: script.async });
          queueMicrotask(() => script.onload && script.onload());
        },
      },
    },
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox);
  return { panel, message, button, scripts };
}

(async () => {
  // XHR sees active loader: block exploit initialization.
  {
    const test = setup({ xhrActive: true });
    await flush();
    assert.equal(test.scripts.length, 0);
    assert.equal(test.button.hidden, true);
    assert.match(test.message.textContent, /already active/);
  }

  // XHR is unavailable but fetch detects the loader: also block.
  {
    const test = setup({ fetchActive: true });
    await flush();
    await flush();
    assert.equal(test.scripts.length, 0);
    assert.equal(test.button.hidden, true);
    assert.match(test.message.textContent, /already active/);
  }

  // Neither transport can confirm: preserve fail-closed manual confirmation.
  {
    const test = setup();
    await flush();
    await flush();
    assert.equal(test.scripts.length, 0);
    assert.equal(test.button.hidden, false);
    assert.match(test.message.textContent, /fully powered off and restarted/);
    assert.equal(typeof test.button.handler, 'function');
    test.button.handler();
    await flush();
    assert.deepEqual(test.scripts, [
      { src: './src/site.js', type: 'module', async: true },
    ]);
    assert.equal(test.panel.hidden, true);
  }

  console.log('Preflight passed: XHR and fetch both block active elfldr; unknown state remains fail-closed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
