---
title: "Phase 4: Go and containers from scratch"
description: Learn Go quickly, build a production-style service, then build a container runtime out of namespaces, cgroups and overlayfs.
sidebar:
  order: 4
---

**8 weeks · ~48 hours · months 9–11**

## Why this phase exists

Go is the language of the infrastructure ecosystem: Kubernetes, Docker, containerd, Terraform, Prometheus, etcd, CoreDNS. With C, Java and C# behind you, it'll take **two weeks, not two months**. Then you'll use it to build a container runtime, and every Linux and networking primitive from Phases 2–3 comes back together.

## Primary resources

| Resource | Use |
|---|---|
| [A Tour of Go](https://go.dev/tour/) | Day one. |
| ***The Go Programming Language*** (Donovan & Kernighan, [gopl.io](https://www.gopl.io/)) | Spine. Its Kernighan lineage makes it a good follow-on from C. Some of it predates generics and modules; fill those gaps with the official docs. |
| *Learning Go*, 2nd ed. (Bodner) | Alternative spine: more current, more idiomatic modern Go. |
| [Go by Example](https://gobyexample.com/) and [Effective Go](https://go.dev/doc/effective_go) | Quick reference and idioms. |
| [Containers From Scratch](https://github.com/lizrice/containers-from-scratch) (Liz Rice) | Repo and talk ("Containers From Scratch", on YouTube): a container in ~100 lines of Go. |
| [iximiuz.com](https://iximiuz.com/en/) and [iximiuz Labs](https://labs.iximiuz.com/) | The best writing on container internals; hands-on playgrounds. |
| [OCI runtime spec](https://github.com/opencontainers/runtime-spec) and [image spec](https://github.com/opencontainers/image-spec) | What "a container image" and "a container" formally are. |
| `man 7 namespaces`, `man 7 cgroups`, `man 7 capabilities`, `man 2 pivot_root` | The primary sources. |

## Week by week

### Weeks 1–2: Go, fast

- **Read / do:** the Tour of Go in one sitting. Then the spine book's chapters on types, functions, methods, interfaces, goroutines and channels, and packages and tooling. Skim what maps directly to C#.
- **Build:** **port the chat server from Phase 3 to Go.** Use a goroutine per connection, channels for broadcast, and `context` for shutdown. Write in your log how it compares with the `epoll` version: what the Go runtime does for you (netpoller, M:N scheduling), and what it costs.

### Week 3: A production-style service

- **Build:** a small HTTP service (a URL shortener or a paste bin, backed by SQLite or Postgres) with:
  - Structured logging (`log/slog`), configuration from environment variables, graceful shutdown on SIGTERM.
  - `/healthz` and `/readyz` endpoints, and Prometheus metrics (`client_golang`) for request rate, errors and duration.
  - Tests, a benchmark, and a `pprof` endpoint. Run with `-race`.
- This service is the workload you deploy through all of Phase 5, so build it properly.

### Weeks 4–5: A container runtime

- **Watch:** Liz Rice's *Containers From Scratch* talk. **Read:** `man 7 namespaces` and `man 7 cgroups`, and iximiuz on namespaces, cgroups and pivot_root.
- **Build:** **`minictr`**, a container runtime in Go, step by step:
  1. `minictr run <rootfs> <cmd>`: a new UTS, PID and mount namespace (`SysProcAttr.Cloneflags`), with the hostname set.
  2. Root filesystem from the [Alpine mini root filesystem](https://alpinelinux.org/downloads/): `pivot_root`, then mount a fresh `/proc`.
  3. **overlayfs:** a read-only lower layer plus a per-container upper layer, so the base image is never modified.
  4. **cgroups v2:** memory and pids limits, by writing to `/sys/fs/cgroup`. Prove them with a fork bomb and a memory hog.
  5. **Networking:** a new net namespace, plus a veth pair into a bridge. This is your Phase 3 `netlab.sh`, in Go (e.g. with the `vishvananda/netlink` package).
  6. *(stretch)* User namespaces (rootless), dropping capabilities, a seccomp filter.

### Week 6: OCI, images and the real stack

- **Read:** the OCI image spec overview. How Docker is structured: dockerd → containerd → containerd-shim → runc.
- **Do:** pull an image with `skopeo` or `crane`, unpack its layers by hand with `tar`, and read the manifest and config JSON. Run an OCI bundle directly with `runc`. Then make `minictr` run an unpacked OCI image.

### Week 7: Building good images, and container security

- **Do:** multi-stage builds, distroless or scratch base images, a non-root user, a read-only root filesystem, and a correct PID 1 (signal forwarding and zombie reaping, which you understand now). Rebuild your Phase 4 service image to under 20 MB.
- **Read:** container security basics: capabilities, seccomp and AppArmor defaults, why a container escape usually goes through the kernel or a misconfigured mount. Liz Rice's *Container Security* is the book if you want more.
- **Glance at:** image signing (`cosign`) and SBOMs (`syft`). Enough to discuss, not to master.

### Week 8: Consolidate and homelab

- [Homelab track](../../tracks/homelab/) Phase 4: rebuild your self-hosted services as proper images, built in CI.
- Write the `minictr` README with a diagram mapping each feature to a kernel primitive. It makes a strong portfolio piece.

## Checkpoints

- [ ] "A container is just a process." Defend that with the specific kernel features involved.
- [ ] What does `docker run -p 8080:80` do in netfilter terms?
- [ ] Why does PID 1 in a container need to handle signals and reap zombies? What do `tini` and `--init` do?
- [ ] What is an image layer, and what happens when a container writes to a file from a lower layer?
- [ ] Goroutines vs. OS threads: what does the Go scheduler do, and when does a goroutine block a thread?
- [ ] How would you find a memory leak or CPU hotspot in a Go service? (pprof)
