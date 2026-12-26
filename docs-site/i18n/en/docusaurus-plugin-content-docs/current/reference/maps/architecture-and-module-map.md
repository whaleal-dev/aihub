---
title: "Architecture and Module Map"
description: "The repository has only three Maven modules: aihub, starter, and BOM."
tags: [concept]
---

# Architecture and Module Map

```text
aihub-sdk          (parent POM, publishes no business code)
├─ aihub           core client
├─ aihub-spring-boot-starter
└─ aihub-bom
```

Dependency direction: starter → aihub. The BOM only aligns versions.

The public documentation site is `docs-site/`, published at https://whaleal-dev.github.io/aihub/

Suggested order for reading the source: `service/factory/AiService.java` → `platform/<provider>/` → `network/`.
