# Changelog

## Unreleased — v0.7.0-based development branch (2026-12-01)

No new stable release, installer, published tag or binary compatibility guarantee.
The upstream version remains 0.7.0; these entries describe local source changes.

### Added and fixed
- International Lark domain selection across HTTP/WebSocket and settings;
  international inbound messages require an explicit allowed user list.
- Optional WebSocket proxy/diagnostics via documented environment variables,
  SDK reconnect/timeouts, and duplicate-start protection.
- Consistent single-dollar chat math during streaming and history reopening;
  currency must be escaped. The old chat-math setting remains ineffective.
- History browsing avoids runtime activation; chat-status lookup times out
  after eight seconds. Generation retains the existing execution queue.
- Width-aware message height caches and conversation resize anchoring.
- Private runtime/configuration/build exclusions and explicit proxy dependency
  metadata using the already-locked version, without dependency installation.

### Verification and limitations
- Previously passed: 60 targeted tests; 19 changed TypeScript files syntax-checked.
  These tests were not repeated for documentation/publication preparation.
- Pending: real SDK integration, complete type/build checks, approval A→B→A
  desktop flow, formula-heavy history resize acceptance and release validation.
- Source signature review is preliminary; binary/non-UTF-8 assets, complete
  upstream history and all dependency-distribution obligations are not cleared.
- The model-specific reasoning_effort extension and ActivityWatch bridge are
  excluded; see [maintenance notes](docs/local-development.md) for differences.

Original upstream history, LICENSE and copyright notice remain intact.
