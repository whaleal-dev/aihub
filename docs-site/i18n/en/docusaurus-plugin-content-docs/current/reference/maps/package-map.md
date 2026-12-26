---
title: "Package Map"
description: "Packages worth reading first in the aihub module."
tags: [concept]
---

# Package Map

Source root: `aihub/src/main/java/com/whaleal/aihub/`

| Package group | Responsibility |
| --- | --- |
| `service` / `service.factory` | `AiService`, platform enum, I*Service interfaces |
| `platform` | Provider request/response entities and HTTP calls |
| `config` | Per-provider Config |
| `network` | OkHttp, proxy, timeout |
| `listener` | SSE |
| `tool` / `annotation` | Function Schema and optional local invoke |
| `exception` | Error mapping |
| `rerank` | Rerank entities |

There are no `mcp`, `rag`, `vector`, or `agentflow` packages.
