---
title: "First Tool Call"
description: "The client encodes tools into the request and parses tool_calls; executing tools is up to the caller."
tags: [concept]
---

# First Tool Call

aihub handles **protocol fields**, not a tool runtime.

1. Get `tools` via `@FunctionCall` or a hand-written schema
2. Put them into `ChatCompletion` / `ResponseRequest`
3. Read `tool_calls` from the response
4. **Your code** executes the function and sends the result back as a `tool` message

This repository provides no MCP, Skill file loading, or Agent loop.

For the shortest examples see [Function Calling](/docs/capabilities/tools/function-calling) and [Annotation-based Tools](/docs/capabilities/tools/annotation-based-tools).
