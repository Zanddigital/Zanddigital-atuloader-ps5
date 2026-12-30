# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [v0.9.9] - 2026-12-30

### Runtime
* Remove the added fresh-boot confirmation overlay and restore static `src/site.js` module loading, matching the upstream v0.9.0 entry flow.
* Keep the upstream static parser order for bootstrap, Wobkot core scripts, adapter, and app.js.
* Keep the payload, exploit, ROP, ELF-loader, and Payload Manager binaries unchanged.
* Diagnostic comparison build only; this does not claim a confirmed fix for WebKit out-of-memory errors.

### Validation
* Automated CI and PS5 hardware validation pending.

## [v0.9.8] - 2026-12-30

### Branding
* Replace the ZD-only generated application icon with the supplied ZD Game Teach artwork for the PS5 homescreen and Windows host icon.

### Runtime
* Keep the v0.9.7 fresh-boot confirmation and upstream v0.9.0 core-script parser order unchanged.
* Do not modify Wobkot, Relapse, ROP, ELF-loader, autoload handoff, or Payload Manager binaries in this diagnostic build.
* This build is a controlled comparison candidate, not a claimed fix for WebKit out-of-memory failures. Hardware validation on PS5 Slim FW 12.20 is required.

### Validation
* Automated CI and PS5 hardware testing pending.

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
