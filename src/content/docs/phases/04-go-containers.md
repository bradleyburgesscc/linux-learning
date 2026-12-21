---
title: "Phase 4: Go and containers"
description: "Go, then containers built from namespaces, cgroups and overlayfs, and the OCI specs."
sidebar:
  order: 4
---

**8 weeks · ~48 h · months 9–11**

Covers: Go (including concurrency, testing and profiling), namespaces, cgroups v2, pivot_root and overlayfs, capabilities and seccomp, OCI images and runtimes, image building.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1 | [A Tour of Go](https://go.dev/tour/) | All of it. | 3 |
| 1–2 | ★ ***The Go Programming Language*** (Donovan & Kernighan, [gopl.io](https://www.gopl.io/)) *or* *Learning Go*, 2e (Bodner) | GOPL ch. 1–9 (through goroutines, channels and concurrency with shared variables). GOPL predates generics and modules; *Learning Go* 2e is current. | 8 |
| 2–3 | [Learn Go with Tests](https://quii.gitbook.io/learn-go-with-tests) | The Go fundamentals section as practice, then the "Build an application" section (an HTTP server, built test-first). | 8 |
| 3 | [Go Diagnostics](https://go.dev/doc/diagnostics) and [Instrumenting a Go application](https://prometheus.io/docs/guides/go-application/) (Prometheus) | pprof, tracing, the race detector; exposing metrics. | 2 |
| 3 | [Effective Go](https://go.dev/doc/effective_go), [Go by Example](https://gobyexample.com/) | Reference. | — |
| 4 | Liz Rice, *Containers From Scratch* (talk on YouTube) and [repo](https://github.com/lizrice/containers-from-scratch) | Watch, then rebuild it yourself from the repo. | 4 |
| 4–5 | [Linux containers in 500 lines of code](https://blog.lizzie.io/linux-containers-in-500-loc.html) (Lizzie Dixon) | A container runtime in C: namespaces, capabilities, seccomp, cgroups, user namespaces. | 8 |
| 4–5 | Man pages | `namespaces(7)`, `cgroups(7)`, `capabilities(7)`, `pivot_root(2)`, `user_namespaces(7)`. | 2 |
| 5 | [iximiuz.com](https://iximiuz.com/en/) | The container posts: namespaces, cgroups, pivot_root, images, OCI. | 3 |
| 6 | [OCI image spec](https://github.com/opencontainers/image-spec) and [runtime spec](https://github.com/opencontainers/runtime-spec) | Image manifest, config, layers; the runtime bundle and config. | 3 |
| 6 | [iximiuz Labs](https://labs.iximiuz.com/) | Container tutorials and challenges. | 3 |
| 7 | [Docker build best practices](https://docs.docker.com/build/building/best-practices/) | Multi-stage builds, minimal bases, non-root users. | 2 |
| 7 | *Container Security* (Liz Rice) *(optional)* | Ch. on namespaces, cgroups, images, isolation. | 3 |
| 8 | Buffer / review | — | — |

## Projects

- [ ] Learn Go with Tests: "Build an application"
- [ ] Containers From Scratch (rebuilt yourself)
- [ ] Linux containers in 500 lines of code

## Alternatives and companions

| Resource | Notes |
|---|---|
| [Gophercises](https://gophercises.com/) | Small Go exercises, with videos. |
| *Writing An Interpreter In Go* (Ball) | Go practice that also covers language implementation. See [Beyond](../../beyond/side-quests/). |
