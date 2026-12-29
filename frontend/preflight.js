/* Lightweight preflight: detect an existing ELF loader before Wobkot initialization. */
(function (global) {
  'use strict';
  var panel = document.getElementById('preflight-panel');
  var message = document.getElementById('preflight-message');
  var button = document.getElementById('preflight-continue');
  var probeUrl = 'http://127.0.0.1:9021/?uri=file%3A%2F__zanddigital_preflight_missing__';

  // elfldr's HTTP GET handler sends a 200 response with
  // Access-Control-Allow-Origin: * before trying to read the deliberately
  // missing file. The read then fails before payload_spawn: no payload runs.
  // Prefer XHR for older WebKit builds; fall back to fetch/no-cors in case
  // that WebKit build rejects XHR's loopback request.
  function probeWithXHR() {
    return new Promise(function (resolve) {
      var xhr;
      try {
        if (typeof XMLHttpRequest === 'undefined') {
          resolve('unknown');
          return;
        }
        xhr = new XMLHttpRequest();
        xhr.open('GET', probeUrl + '&zand_preflight=' + Date.now(), true);
        xhr.timeout = 2500;
        xhr.onload = function () {
          resolve(xhr.status >= 200 && xhr.status < 300 ? 'active' : 'unknown');
        };
        xhr.onerror = function () { resolve('unknown'); };
        xhr.ontimeout = function () { resolve('unknown'); };
        xhr.onabort = function () { resolve('unknown'); };
        xhr.send(null);
      } catch (error) {
        resolve('unknown');
      }
    });
  }

  function probeWithFetch() {
    return new Promise(function (resolve) {
      if (typeof fetch !== 'function') {
        resolve('unknown');
        return;
      }
      var settled = false;
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        if (controller) controller.abort();
        resolve('unknown');
      }, 2200);
      var options = { mode: 'no-cors', cache: 'no-store' };
      if (controller) options.signal = controller.signal;

      fetch(probeUrl + '&zand_preflight=' + Date.now(), options).then(function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve('active');
      }).catch(function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve('unknown');
      });
    });
  }

  function probeElfldr() {
    return probeWithXHR().then(function (state) {
      return state === 'active' ? 'active' : probeWithFetch();
    });
  }

  function startRuntime() {
    button.hidden = true;
    button.disabled = true;
    message.textContent = 'Starting WebKit runtime...';
    var script = document.createElement('script');
    script.type = 'module';
    script.src = './src/site.js';
    script.onload = function () { panel.hidden = true; };
    script.onerror = function () {
      button.disabled = false;
      button.hidden = false;
      message.textContent = 'Could not load the WebKit runtime. Check the cached files and retry after a fresh restart.';
    };
    document.body.appendChild(script);
  }

  probeElfldr().then(function (state) {
    if (state === 'active') {
      message.textContent = 'ELF Loader is already active on 127.0.0.1:9021. The exploit session is already running. Do not launch it again. Fully power off the PS5, then start a fresh session if needed.';
      button.hidden = true;
      return;
    }
    message.textContent = 'Could not confirm whether ELF Loader is active. Continue only if the PS5 has been fully powered off and restarted, and you have not run the exploit in this boot.';
    button.hidden = false;
    button.disabled = false;
    button.addEventListener('click', startRuntime);
  });
})(window);
