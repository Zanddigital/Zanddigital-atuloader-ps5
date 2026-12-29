#!/usr/bin/env python3
"""Verify the modular Wobkot build and its staged runtime assets."""

import os
import subprocess
import sys
import tempfile


ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOADER = os.path.join(ROOT, "third_party", "ps5-webkit-remote-loader")


def require(condition, message):
    if not condition:
        raise AssertionError(message)


with tempfile.TemporaryDirectory() as temporary:
    output = os.path.join(temporary, "page")
    os.makedirs(os.path.join(output, "payloads", "lua"))
    open(os.path.join(output, "payloads", "lua", "relapse.lua"), "wb").close()
    open(os.path.join(output, "payloads", "stale.js"), "wb").close()
    elfldr = os.path.join(temporary, "elfldr.elf")
    payload = os.path.join(temporary, "autoload.elf")
    for path in (elfldr, payload):
        with open(path, "wb") as stream:
            stream.write(b"\x7fELFtest")

    subprocess.run([
        sys.executable, os.path.join(ROOT, "tools", "build_modular_page.py"),
        "--output-dir", output,
        "--loader-dir", LOADER,
        "--version", "test",
        "--build-time", "test",
        "--elfldr-bin", elfldr,
        "--payload-bin", payload,
    ], cwd=ROOT, check=True)

    def present(relative):
        return os.path.isfile(os.path.join(output, relative))

    require(present("vendor/wobkot/src/userland.js"), "Wobkot userland was not staged")
    require(present("vendor/wobkot/src/kernel.js"), "deferred Wobkot kernel was not staged")
    require(not present("vendor/wobkot/host.py"), "upstream Wobkot host was staged")
    require(not present("vendor/wobkot/src/ps4/impl.js"), "unused PS4 runtime was staged")
    require(present("preflight.js"), "early ELF-loader preflight was not staged")
    require(present("payloads/autoloader.js"), "selection orchestrator was not staged")
    require(present("payloads/relapse.js"), "Wobkot Relapse wrapper was not staged")
    require(present("payloads/autoload.js"), "final ELF handoff was not staged")
    require(not present("payloads/stale.js"), "unreferenced payloads survived the clean build")
    require(not present("payloads/lua/relapse.lua"), "stale Lua Relapse survived the clean build")
    require(present("offsets/7.61.js"), "firmware offsets were not staged")
    require(present("src/main.js"), "loader runtime was not staged")
    require(present("src/utils/rop_slave.js"), "ROP worker was not staged")
    for retired in ("firmware.js", "rop.js", "webkit.js"):
        require(not present("src/" + retired), "retired runtime file was staged: " + retired)
    elfloaders = [name for name in os.listdir(os.path.join(output, "shared"))
                  if name.startswith("elfldr-ps5") and name.endswith(".elf")]
    require(elfloaders == ["elfldr-ps5.elf"], "unexpected ELF loader set: " + repr(elfloaders))

    with open(os.path.join(output, "index.html"), encoding="utf-8") as stream:
        html = stream.read()
    order = [
        html.find("src/wobkot_bootstrap.js"),
        html.find("vendor/wobkot/src/misc.js"),
        html.find("vendor/wobkot/src/ps5/impl.js"),
        html.find("vendor/wobkot/src/userland.js"),
        html.find("src/wobkot_adapter.js"),
        html.find('src="./app.js"'),
        html.find('src="./preflight.js"'),
    ]
    require(all(position >= 0 for position in order), "modular index is missing runtime or preflight scripts")
    require(order == sorted(order), "preflight must follow runtime definitions and presentation setup")
    require('type="module" src="./src/site.js"' not in html,
            "Wobkot site module must not start before preflight")
    with open(os.path.join(output, "preflight.js"), encoding="utf-8") as stream:
        preflight = stream.read()
    required = [
        "127.0.0.1:9021",
        "mode: 'no-cors'",
        "script.src = './src/site.js'",
        "script.type = 'module'",
    ]
    require(all(item in preflight for item in required),
            "preflight must probe elfldr before importing the Wobkot site module")
    require("[[VERSION_PLACEHOLDER]]" not in preflight,
            "unexpanded preflight placeholders remain")
    require("[[PAYLOAD_ELF_FILENAME]]" not in preflight,
            "payload filename was not substituted")


print("Modular Wobkot staging passed")
