---
title: "Security Notes"
description: "Credential and tool_calls boundaries when using the aihub client."
tags: [concept]
---

# Security Notes

- Pass credentials only through environment variables or a secrets manager.
- Never log the Authorization header.
- `tool_calls` is model output: treat it as untrusted data; this library only parses JSON.
- This repository contains no MCP, RAG ingestion, or sandbox execution; those boundaries live in your application.

For the disclosure process see [SECURITY.md](https://github.com/whaleal-dev/aihub/blob/main/SECURITY.md) in the repository root.
