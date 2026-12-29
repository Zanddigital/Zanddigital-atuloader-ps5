# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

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

## [v0.8.2] - 2026-11-21

* Fixed FW 5.xx being rejected by the Wobkot adapter before exploitation.

### Dependencies
* Updated [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader)
  to commit [`073718c`](https://github.com/itsPLK/ps5-webkit-remote-loader/tree/073718c) (v0.3.1).

## [v0.8.1] - 2026-11-20

### Dependencies
* Updated Wobkot to [`38ad28e`](https://github.com/ufm42/wobkot/tree/38ad28e)
  - Added Relapse support for FW 5.00, 5.02, 5.10, and 5.50.
  - Updated offsets for FW 6.00, 6.02, 13.40, and 13.60.

This expands support for FW 5.00–13.60.

## [v0.8.0] - 2026-11-20

* Migrated to Wobkot and Relapse.

## [v0.7.1] - 2026-11-08

* Fixed Poops stability.

## [v0.7.0] - 2026-11-06

* Modular AppCache loading and automatic exploit selection.

