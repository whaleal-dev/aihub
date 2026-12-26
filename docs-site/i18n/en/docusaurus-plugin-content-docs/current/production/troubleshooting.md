---
title: "Troubleshooting"
description: "Check the API key, baseUrl, model name, and PlatformType first when a client call fails."
tags: [how-to]
---

# Troubleshooting

| Symptom | Check first |
| --- | --- |
| 401 / 403 | API Key; whether a key from another platform was used by mistake |
| 404 / model not found | Model name; whether baseUrl includes the correct path |
| Timeout | Network, proxy, `timeout` |
| No SSE events | Whether a streaming API was used; whether a listener is bound |
| Parse error | Whether the provider response matches the current entity fields |

Do not paste full credentials into an Issue. You may provide the provider, the baseUrl type, and the model name.

See also [Java Quickstart](/docs/getting-started/quickstart-java).
