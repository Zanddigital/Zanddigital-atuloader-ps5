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


