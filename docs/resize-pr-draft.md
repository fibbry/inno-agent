# Proposed upstream pull request

Target: `hhyqhh/inno-agent:main` from `fibbry/inno-agent:fix/chat-resize-anchor`.
The public fork and pull request have not been created.

## Title

Fix blank chat tails and preserve history position after window resize

## Body

After a long answer wraps in a narrow window, widening the window can leave the
old minimum-height watermark attached to a shorter message. Bottom-following
then exposes a blank tail even though message content still exists. The same
width-independent watermark remains in main at
`90de979997acf8f408707a5df3736760bfce649f`.

Reset the watermark when layout width changes, retaining the existing protection
against same-width streaming reparses. Observe both the content and scroll
viewport, coalesce resize handling per frame, and preserve a visible text anchor
while reading history. Latest-position mode continues using the existing bottom
follower. Clean up observers/listeners/animation frames on unmount.

This branch contains only four resize-related implementation/test files. It does
not include the separate Lark, proxy, math or session-navigation changes.

### Validation

- Cherry-picked the isolated fix onto the inspected main without conflicts.
- A new isolated callback regression uses the actual upstream and patched
  LiveTraceBody functions with mocked React and layout measurements: narrow
  height 1400px, then wide natural height 400px; upstream retains 1400px and the
  patched function returns 400px. This is not a browser-layout acceptance test.
- Historical validation on the v0.7.0 maintenance branch: three resize component
  tests, four streaming-code regressions and eleven isolated Electron checks;
  those results are not claimed as rerun on current main.
- Current-main source build was attempted but blocked by the absent local
  dependencies/compiler. No packages were installed and no installer was built.
- Current-main full component/type/build validation, real desktop resize
  acceptance and light/dark visual review remain pending.

### Manual review scenario

Open a long conversation, resize wide → narrow → wide, and confirm text remains
visible without a compensating scroll. At the bottom, verify following still
works. In history, verify the same passage remains visible across width/height
changes and maximize/restore. Include formula/code content and both themes.

This is a focused development contribution, not a claim that all resize-related
blank screens are fixed or that a stable release has been produced.
