# NoDB

A tiny, dependency-free Chromium extension that disables the page's IndexedDB API on ChatGPT (chatgpt.com) only. An experimental workaround for excessive browser disk writes, not an official OpenAI product.

## Install

1. Clone or download this repository and extract it.
2. Open `chrome://extensions` in Chromium or Chrome.
3. Enable Developer mode, click **Load unpacked**, and select the repository directory.
4. Refresh ChatGPT. Disable the extension and refresh again to undo the change.

## Why?

A 24-hour observation on Windows 10 22H2 / Chromium 151 (December 9–10, 2026) using kernel ETW found approximately 2,020 MiB of disk writes attributed by file-path category to ChatGPT IndexedDB, while its directory occupied about 16.8 MiB at the end of the investigation. No ETW events were reported lost. This is cumulative observed disk I/O, not a measured write-amplification ratio. Cached writes attributed to System were included when categorized by path. The underlying cause has not been established.

The extension is an experiment: we have confirmed that the page exposes no IndexedDB API and that a refreshed logged-in conversation can send messages and receive replies in our test environment. Reduced disk writes have not yet been measured over a comparable interval.

## How it works

A Manifest V3 content script runs in the page's MAIN world at document_start and defines window.indexedDB as undefined. It does not delete existing databases, modify cookies, transmit data, or request broad host access. Only chatgpt.com is matched.

## Limitations

- Some ChatGPT features may break or lose local state. Disable the extension and refresh if this happens.
- Workers and non-matching frames may retain IndexedDB access. This is not a complete browser-level storage blockade.
- Other storage APIs and browser caches remain enabled.
- Compatibility and write savings may change with browser or website updates.
- The extension is experimental and not a security/privacy boundary.

## Verify

After refreshing ChatGPT, run the following in the page's DevTools console:

```js
typeof window.indexedDB // "undefined"
```

To measure disk writes, compare comparable usage intervals before and after enabling the extension, using Windows ETW or another appropriate disk I/O monitor. Report browser version, workload, interval, and whether messages and other features work. Do not publish raw traces containing personal information.

## License

MIT.
