// Verify that an active ELF loader is detected before any Wobkot script is loaded.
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
  const sandbox = {
    AbortController,
    setTimeout,
    clearTimeout,
    fetch: async (url, init) => {
      assert.equal(url, 'http://127.0.0.1:9021/?uri=file%3A%2F__zandigital_preflight_missing__');
      assert.equal(init.mode, 'no-cors');
      assert.equal(init.cache, 'no-store');
      if (options.active) return { type: 'opaque' };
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
  return { sandbox, panel, message, button, scripts };
}

(async () => {
  // Active loader: no exploit/runtime script may be loaded and no override is offered.
  {
    const test = setup({ active: true });
    await flush();
    assert.equal(test.scripts.length, 0);
    assert.equal(test.button.hidden, true);
    assert.match(test.message.textContent, /already active/);
    assert.match(test.message.textContent, /Fully power off/);
  }

  // No response: fail closed until the user explicitly confirms a fresh boot.
  {
    const test = setup();
    await flush();
    assert.equal(test.scripts.length, 0);
    assert.equal(test.button.hidden, false);
    assert.match(test.message.textContent, /fully powered off and restarted/);
    assert.equal(typeof test.button.handler, 'function');
    await test.button.handler();
    assert.deepEqual(test.scripts.map(script => script.src), [
      './src/wobkot_bootstrap.js',
      './vendor/wobkot/src/misc.js',
      './vendor/wobkot/src/ps5/impl.js',
      './vendor/wobkot/src/userland.js',
      './src/wobkot_adapter.js',
      './app.js',
      './src/site.js',
    ]);
    assert.equal(test.scripts[6].type, 'module');
    assert.equal(test.scripts.some(script => script.src.includes('site.js')), true);
    assert.equal(test.panel.hidden, true);
    assert.equal(test.sandbox.WKAL_PAGE.version, '[[VERSION_PLACEHOLDER]]');
    assert.equal(test.sandbox.STANDALONE.payloads[0].args[0], '[[PAYLOAD_ELF_FILENAME]]');
  }

  console.log('Preflight passed: active elfldr blocks WebKit initialization; unknown state requires explicit fresh-boot confirmation.');
})().catch(error => { console.error(error); process.exitCode = 1; });
