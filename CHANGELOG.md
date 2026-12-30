# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [v0.9.7] - 2026-12-30

### Fixed
* Restore the upstream v0.9.0 static parser-load order for the core Wobkot runtime scripts.
* Defer only the final `src/site.js` runner module until explicit fresh-boot confirmation, avoiding the v0.9.6 dynamic injection of every core script after the button press.
* Preserve the native TCP and process-privilege guards in the payload orchestrator; exploit and payload binaries remain unchanged.

### Validation
* Automated build and real PS5 hardware verification pending.

## [v0.9.6] - 2026-12-30

### Fixed
* Restore the explicit fresh-boot confirmation before loading any Wobkot/WebKit runtime script.
* Defer runtime script loading until the user confirms that the PS5 was fully powered off and restarted and that no exploit or loader has run in the current boot.
* Load runtime scripts sequentially after confirmation to preserve their dependency order.
* Retain the native TCP and process-privilege checks in the autoloader as a second safety layer.
* Add regression coverage for the preflight gate and modular page staging.

### Validation
* Automated CI and real-console validation are pending; this entry documents the intended v0.9.6 change, not a completed release.

## [v0.9.5] - 2026-12-29

### Fixed
* Remove the browser-level HTTP/Fetch ELF-loader probe, which remained inconclusive on the tested PS5 WebKit environment even after a full power-off.
* Restore the normal modular runtime startup and rely on the existing native TCP connect preflight in `payloads/autoloader.js`, which runs before the kernel exploit dispatch.
* Preserve fail-safe behavior: an active loader skips the exploit; an inconclusive native socket/privilege check stops the queue instead of blindly retrying.
* Leave exploit, ROP, ELF-loader, and Payload Manager binaries unchanged.

## [v0.9.4] - 2026-12-29

### Fixed
* Improve early ELF-loader detection by trying XMLHttpRequest first and falling back to Fetch, accommodating WebKit builds where one loopback transport is unavailable.
* Add a cache-busting query to the harmless missing-file probe so stale browser cache entries cannot affect the result.
* Preserve fail-closed behavior: if neither transport can confirm the loader state, explicit fresh-boot confirmation is still required.
* Keep the probe harmless: elfldr returns its HTTP response before the deliberately missing file lookup fails, before any payload can be spawned.

## [v0.9.3] - 2026-12-29

### Fixed
* Add a lightweight ELF-loader preflight before Wobkot initialization, preventing a second exploit attempt when port 9021 is already active.
* Require explicit fresh-boot confirmation when the preflight result is inconclusive.
* Fail closed in the payload orchestrator when ELF-loader or process-privilege checks fail unexpectedly.
* Bundle the same guarded modular page into the native ELF installer and Windows EXE host build.


## [v0.9.2] - 2026-12-29

### Dependencies
* Pin the bundled `ps5-unified-autoloader` release to **v0.1.9**, which embeds **PS5 Payload Manager v0.6.7** (rebuilt with the latest SDK).

### Branding
* Rename the installed home-screen application to **ZANDDIGITAL Atuloader**.

## [v0.9.0] - 2026-12-07

### Dependencies
* Updated Wobkot to [`728f988`](https://github.com/ufm42/wobkot/tree/728f988)
  - Relapse now works fully offline.
* Updated [ps5-unified-autoloader](https://github.com/itsPLK/ps5-unified-autoloader) to v0.1.8
  - includes bundled [Payload Manager](https://github.com/itsPLK/ps5-payload-manager) v0.6.6
* Updated [ps5-elfldr](https://github.com/itsPLK/ps5-elfldr) to v0.28

### Changed
* Dropped the Poops payload; Wobkot Relapse is the only kernel exploit.

## [v0.8.4] - 2026-11-23

### Dependencies
* Updated Wobkot to [`452046e`](https://github.com/ufm42/wobkot/tree/452046e)
  - Added Relapse support for FW 3.00, 3.10, 3.20, 4.00, 4.02, 4.03, 4.50, and 4.51.

This expands supported firmware to **3.00–13.60**.

## [v0.8.3] - 2026-11-21

### Dependencies
* Updated Wobkot to [`8abe4a9`](https://github.com/ufm42/wobkot/tree/8abe4a9)
  - Updated offsets for FW 5.00, 5.02, 5.10, 5.50, 6.00, 6.02, and 6.50.

## [v0.8.2] - 2026-11-20

* Fixed FW 5.xx being rejected by the Wobkot adapter before exploitation.

### Dependencies
* Updated [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader)
  to commit [`073718c`](https://github.com/itsPLK/ps5-webkit-remote-loader/tree/073718c) (v0.3.1).

## [v0.8.1] - 2026-11-20

### Dependencies
* Updated Wobkot to [`38ad28e`](https://github.com/ufm42/wobkot/tree/38ad28e)
  - Added Relapse support for FW 5.00, 5.02, 5.10, and 5.50.
  - Updated offsets for FW 6.00, 6.02, 13.40, and 13.60.

This expands supported firmware to **5.00–13.60**.

## [v0.8.0] - 2026-11-20

* **Migrated to Wobkot**: Now uses [ufm42's Wobkot](https://github.com/ufm42/wobkot)
  base and Relapse implementation as the preferred exploit,
  with Poops used automatically as the fallback where appropriate.
  This expands supported firmware to **6.00–13.60**.

### Dependencies
* Updated [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader)
  to commit `2c87626`.

## [v0.7.1] - 2026-11-08

* **Fixed Poops stability**: A stability fix for Relapse in v0.7.0 was unintentionally affecting Poops, causing slower runs and more kernel panics.
* **Cleaned up Poops logging**: Poops now shows cleaner, less noisy output.

### Dependencies
* Updated [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader) to v0.2.2

## [v0.7.0] - 2026-11-06

Most of this release is changes in [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader), the shared base this project builds on. Main changes:

* **Switched Relapse to [notmaj0r](https://github.com/notmaj0r)'s [Lua implementation](https://github.com/notmaj0r/remote_lua_loader)**: Adapted to run through the remote loader's new Lua runtime (LuaK1t)
* **Fixed freezes/hangs during loading**: Resolved several causes of the loader hanging or freezing mid-load in the shared exploit runner.
* **Modular AppCache loading**: Replaced the monolithic single-file HTML bundle (with payloads inlined as base64) with a modular architecture staged into AppCache, cutting build artifact sizes substantially (`host.py` ~11.9MB → ~3.7MB, installer `.elf` ~3.9MB → ~2.1MB).
* **Automatic exploit selection**: Automatically selects the best exploit based on firmware version and network status:
  - **FW > 12.00 and FW <= 13.60**: Relapse (Poops does not support > 12.00)
  - **FW == 9.05**: Poops (Relapse does not support 9.05)
  - **Active network connection**: Relapse
  - **Offline (FW <= 12.00)**: Poops (works without active network connection)

### Dependencies
* Updated [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader) to v0.2.0
* Updated [ps5-unified-autoloader](https://github.com/itsPLK/ps5-unified-autoloader) to v0.1.7

## [v0.6.2] - 2026-10-28

- Updated [ps5-unified-autoloader](https://github.com/itsPLK/ps5-unified-autoloader) to v0.1.6
  - includes bundled [Payload Manager](https://github.com/itsPLK/ps5-payload-manager) v0.6.3
- Updated [ps5-elfldr](https://github.com/itsPLK/ps5-elfldr) to v0.27
- Updated [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader) to v0.1.2
  - Added Relapse support for FW 11.40 (credit: [@tidewell](https://github.com/tidewell), [@notmaj0r](https://github.com/notmaj0r))
## [v0.6.1] - 2026-10-08

* **9.05, 11.40 & 11.60**: Added missing offsets to fix Poops support.
  *(Note: Relapse remains unsupported on 9.05 and 11.40)*

## [v0.6.0] - 2026-10-07

### Unified Architecture & Upstream Remote Loader Base
* **Single Shared Base**: WebKit Autoloader is now built on top of [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader), unifying the userland exploit runner, ROP primitives, and payload pipeline across both Poops and Relapse.
* **Developer Iteration & Contributions**: Developers looking to experiment with, test, or improve Poops or Relapse can now do so easily in [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader) by loading payloads over the network (port 9027). Any improvements made in that repo can be contributed upstream to directly benefit both projects.

### Dropped umtx2 (FW <= 5.50)
* **Dropped Legacy umtx2 Support**: Support for firmwares 1.00–5.50 via umtx2 has been dropped in this release. That path was not receiving updates and was blocking development and architectural changes.
* **Future Lower Firmware Support**: Support for lower firmwares may be added back in the future if it is added to [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader). Contributions to bring lower firmware support to the new unified base are welcome!

### Exploit & Stability Improvements
* **Relapse Stability**: Stability and reliability improvements for the Relapse chain.

---
For changelogs of previous releases, see [GitHub Releases](https://github.com/itsPLK/ps5-webkit-autoloader/releases).

