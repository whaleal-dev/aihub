---
title: "Architecture at a Glance"
description: "aihub client layers: configuration, factory, provider adapters, HTTP/SSE."
tags: [concept]
---

# Architecture at a Glance

```text
Application code
  → Configuration + AiService
    → IChatService / IEmbeddingService / media services
      → platform.* provider adapters
        → OkHttp + SSE listeners
```

Spring Boot only puts the same chain into a container. There is no separate Agent / RAG / MCP layer.
