---
title: "Phase 4: Go and containers"
description: "One Go book as the spine, then containers from scratch."
sidebar:
  order: 4
---

**8 weeks · ~48 h · months 9–11**

**Spine:** ***Learning Go***, 2e (Jon Bodner, O'Reilly, 2024). It's current, covers generics, and is written for people who already program.

**Code:** a test-driven Go application, then container runtimes in Go and in C.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1 | [A Tour of Go](https://go.dev/tour/) | All of it, in one sitting. | 3 |
| 1–4 | ★ ***Learning Go***, 2e | Everything except the final chapter (reflection, `unsafe`, cgo), which is optional. | 14 |
| 2–4 | **Project:** [Learn Go with Tests](https://quii.gitbook.io/learn-go-with-tests), "Build an application" section | An HTTP server, JSON, IO, a command-line tool, WebSockets, built test-first. | 10 |
| 5 | Liz Rice, *Containers From Scratch* (talk on YouTube) and [repo](https://github.com/lizrice/containers-from-scratch) | Watch it, then rebuild it yourself in Go. | 4 |
| 5–6 | **Project:** [Linux containers in 500 lines of code](https://blog.lizzie.io/linux-containers-in-500-loc.html) | A container runtime in C: namespaces, capabilities, seccomp, cgroups, user namespaces. | 8 |
| 7 | [iximiuz.com](https://iximiuz.com/en/) container posts, the [OCI image spec](https://github.com/opencontainers/image-spec) | How images and layers work. | 4 |
| 7 | [Docker build best practices](https://docs.docker.com/build/building/best-practices/) | Multi-stage builds, minimal base images, running as non-root. | 2 |
| 8 | Buffer | — | — |

## Projects

- [ ] Learn Go with Tests: "Build an application"
- [ ] Containers From Scratch, rebuilt yourself
- [ ] Linux containers in 500 lines of code

## Where the material is dated

See [Modern alternatives](../../reference/modern-alternatives/). For this phase: *The Go Programming Language* (2015) predates generics and modules; cgroups v1 → v2 in older container posts.

## Alternatives and companions

| Resource | Notes |
|---|---|
| *The Go Programming Language* (Donovan & Kernighan) | Excellent, but from 2015: no generics, no modules. |
| [Go by Example](https://gobyexample.com/), [Effective Go](https://go.dev/doc/effective_go), [Go Diagnostics](https://go.dev/doc/diagnostics) | Reference. |
| [iximiuz Labs](https://labs.iximiuz.com/) | Hands-on container playgrounds. |
| *Container Security* (Liz Rice) | Namespaces, cgroups, images and isolation, from a security angle. |
| Man pages: `namespaces(7)`, `cgroups(7)`, `capabilities(7)` | Primary sources. Read about cgroups v2 specifically in the [kernel docs](https://docs.kernel.org/admin-guide/cgroup-v2.html). |
