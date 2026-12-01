# Local maintenance branch

This branch contains selected desktop/channel fixes based on upstream
[`v0.7.0`](https://github.com/hhyqhh/inno-agent/tree/v0.7.0), commit
`17d20b041b49f0cf76e913ca4217bd796851df58` (2026-10-08).
It is a development branch, not a newly packaged release.

## Baseline provenance

The maintained source's original remote fetch specification selected
`refs/tags/v0.7.0`. All three workspace/root package versions were `0.7.0`.
After allowing CRLF/LF differences, 554 of the tag's 569 tracked files matched
the maintained source; 15 differed and none were missing. The unchanged files
included the entire dependency lockfile, three package manifests, Electron entry
point, Vitest configuration and README. Nearby `v0.6.2`, `v0.8.0` and current
upstream main did not match these fingerprints as a group.

Only 14 modified implementation/test files, the example configuration's Feishu
domain field, and five new domain/resize implementation/test files were selected.
The remaining local-only files were diagnostics and packaged runtime material,
except for a model-specific extension deliberately deferred from this scope.
The original isolated checkpoint commit was not imported as project history.
The checkout retains upstream commit ancestry and tags; it is not shallow.
Historical blobs not required by this checkout may be fetched on demand.

## Migrated changes

| Area | Behavior | Boundaries |
| --- | --- | --- |
| Lark | Shared HTTP/WebSocket domain selection; international Lark requires an explicit allowed user list | Feishu remains the default; Lark does not discover push recipients through an unverified chat list |
| WebSocket | Explicit optional proxy, SDK reconnect/timeouts, duplicate-start guard and fixed-field diagnostics | No personal proxy, absolute local log path or additional reconnect manager |
| Math | Consistent single-dollar parsing for streaming and reopened chat, with existing TeX/code handling | Escape currency as `\$20`; the old settings toggle remains visible but no longer controls chat math |
| Sessions | History browsing avoids runtime activation; chat-status lookup has an 8-second timeout | Generation still uses the existing execution queue; context usage is no longer refreshed by history activation |
| Resize | Invalidate height watermark on width changes; follow newest content or preserve the visible history anchor | No message/database rewriting, page refresh or synthetic scroll input |

The standalone model-specific extension and external activity-monitoring bridge
are not included. No personal allowlists, provider credentials, sessions,
diagnostic captures, dependency directories or program packages were imported.

## WebSocket configuration

Set these only in the environment of the process that launches the application:

- `INNO_FEISHU_WS_PROXY`: optional HTTP(S) proxy URL for the Feishu/Lark SDK
  WebSocket agent. An unset/empty value adds no explicit agent. This does not
  configure all application HTTP traffic or change system proxy settings.
- `INNO_FEISHU_WS_DIAGNOSTIC_PATH`: optional writable file path. An unset/empty
  value disables the additional diagnostic file. Records contain only timestamp,
  fixed state/code and, for received events, the fixed event type. SDK error
  payloads, message text, URLs and credentials are not serialized there.

`https-proxy-agent@^7.0.6` is now an explicit backend dependency. Version 7.0.6
was already in the baseline lockfile; only the workspace declaration changed.
No dependencies were downloaded, upgraded or reinstalled during migration.

## Validation on 2026-12-01

Six targeted test files passed, 60 tests total: mocked Lark/domain/portable WS
options (9), session navigation, math utilities, real MarkdownArtifact rendering
(25), streaming code blocks, and resize watermark behavior. Two stale currency
fixtures were updated to escape dollar signs in accordance with the documented
single-dollar behavior; their assertions were retained. This is not a full suite
or a production build. jsdom emitted existing canvas/ECharts capability warnings.

The real SDK test file could not run in this checkout because the existing local
dependencies lack the SDK/backend packages needed by that test. No install was
attempted. The mock channel test isolates the application logger, avoiding its
unavailable backend logging dependency. Test dependencies were reused through
ignored directory junctions to the existing checkout; they are not part of Git.

Previously recorded resize component/desktop acceptance and math checks remain
historical evidence, not newly repeated desktop acceptance. Pending checks include
real SDK integration, the approval A → history B → A submit/cancel desktop flow,
formula-heavy history resizing and release-build validation. No live model or
remote Lark service calls were made during this migration.

## Preliminary public-source review

The root project license remains MIT with its original notice. Snapshot metadata
identifies the affected Lark SDK, proxy agent and KaTeX as MIT; Streamdown and
`@streamdown/math` as Apache-2.0. The vendored xlsx archive contains license files
and declares Apache-2.0. No PPTist/Univer source or dependency was found in this
v0.7.0 snapshot; obligations of newer upstream versions must be evaluated if
those components are subsequently imported.

The full dependency lockfile also contains LGPL libvips/sharp variants, MPL
lightningcss variants and dual-license components. Some entries lack license
metadata, including mini-lit, khroma and rechoir. This is a preliminary inventory,
not a complete source/notice or binary-distribution license clearance. Actual
platform/runtime contents and bundled notices still need review before a release.

A high-confidence token/private-key signature scan covered the candidate tree's
UTF-8 text files. The one token-shaped match was the unchanged upstream
`SECRET_MARKER` fixture in `fetch-logger.test.ts`, used to test redaction. No new
real credentials were identified. This does not certify upstream history,
binary/non-UTF-8 assets, or all possible secret formats. Local machine paths and
the personal proxy were removed from the migrated channel implementation.

The ignore rules exclude runtime data, chat JSONL, local databases/configuration,
credentials, dependency directories, diagnostics and build outputs while keeping
reviewed example files. They do not replace secret review or untrack historical
files. All migration staging used named file lists, never `git add .`.

The only remote is read-only-intended `upstream`; its local push URL is disabled.
This local safeguard is not an access-control boundary. No remote Fork, push,
tag publication, Release or PR was created. The inherited release workflows can
publish on version tags and must be reviewed before any future remote tag push.

## First public-source review (2026-12-01)

The intended public destination is `fibbry/inno-agent`, a new public fork of
`hhyqhh/inno-agent`. The existing `fibbry/inno-agent-lark` is private and is not
the destination. Publish only the named `develop/local-improvements` and
`fix/chat-resize-anchor` branch refs after approval; do not push tags or all refs.
No public fork, push, release or PR has been created by this preparation.

The separate resize branch targets upstream `main` at
`90de979997acf8f408707a5df3736760bfce649f`. Source inspection still finds the
width-independent height watermark and content-only layout observer. An isolated
regression using the actual upstream and patched LiveTraceBody functions with
mocked React/geometry leaves 1400px versus 400px after widening (expected 400px).
This is evidence for the height-cache defect, not a fresh desktop acceptance
or proof that all resize symptoms have the same cause. The earlier 60 tests
were not repeated and do not establish full compatibility with latest upstream.

All three inherited release workflows trigger on version tags or explicit manual
dispatch, have contents:write, upload build artifacts, and publish non-draft
releases for tags. Named development-branch pushes alone do not match their
triggers. Keep Actions disabled on the new fork for the initial source publication.
Before enabling releases, review manual version interpolation, action pinning,
signing/third-party notices and release permissions. No workflow was executed.
The workflows are unchanged from the audited v0.7.0 baseline.

### Excluded model extension: observable difference

The omitted user extension only matches provider `openai`, model
`gpt-5.4-mini`, API `openai-completions` (/v1/chat/completions), and a payload
containing at least one function tool. It shallow-copies that payload and forces
`reasoning_effort="none"`; tools and other fields stay unchanged. This branch
therefore uses the SDK/provider default for that request instead of forcing none.
If the endpoint requires this combination, tool calls can retain the original
parameter incompatibility or rejection. It does not disable function tools for
all models, and no live request outcome is claimed. Other providers/models, the
Responses API and requests without function tools never matched this extension.
Existing installations retaining their user extension are unaffected by publishing
this source. The extension is not silently bundled or automatically installed.
