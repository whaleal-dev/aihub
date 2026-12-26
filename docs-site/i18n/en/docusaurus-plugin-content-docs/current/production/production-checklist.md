---
title: "Production Checklist"
description: "Checks before going live with the aihub client."
tags: [how-to]
---

# Production Checklist

- [ ] The dependency is `com.whaleal:aihub` (or the starter), and its version matches <a href="https://search.maven.org/artifact/com.whaleal/aihub" rel="nofollow noopener" target="_blank">Maven Central</a>
- [ ] The API Key comes from an environment variable or secrets management, and is not in git
- [ ] `PlatformType` matches the Config / model name
- [ ] Timeout, proxy, and baseUrl are set per environment
- [ ] Streaming calls end the listener when the connection drops
- [ ] If the `tools` field is used: the application has an allowlist for `tool_calls`; the client does not execute them for you
