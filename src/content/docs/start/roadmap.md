---
title: Roadmap at a glance
description: Every phase, its main project and how the parallel tracks line up.
---

## Month by month

| Months | Main path | Homelab | Work | Pico 2 (hobby) |
|---|---|---|---|---|
| 0–3 | **Phase 1, C and the machine:** CS:APP, Data and Bomb Labs, your own `malloc` | Configs in git; Ansible baseline | Read and understand the existing pipelines | Blink, UART, GPIO, PWM, SWD debugging with gdb |
| 3–6 | **Phase 2, Linux and OS:** OSTEP, your own shell, threads, xv6, a kernel module | systemd units, hardening, rebuild from Ansible | Pick up pipeline tickets | I²C driver from the datasheet; interrupts, dual core; bare-metal blink |
| 6–9 | **Phase 3, Networking:** sockets, DNS resolver, namespaces by hand, a TCP/IP stack over TUN | WireGuard, own DNS, nftables, reverse proxy, internal CA | Observability: App Insights and OpenTelemetry | Pico 2 W on Wi-Fi: TCP server, MQTT to the Pi |
| 9–11 | **Phase 4, Go and containers:** Go, a container runtime from scratch, OCI internals | Rebuild services as proper images | Containerise a .NET service | PIO, FreeRTOS |
| 11–15 | **Phase 5, Platform:** Terraform and Azure, pipelines, Kubernetes the Hard Way, an operator, observability, GitOps, **CKA** | k3s, Argo CD, Prometheus and Grafana | IaC for one environment | — |
| 15–18 | **Phase 6, Capstone and pivot:** a mini platform, write-ups, interview prep | It *is* the capstone | Runbooks, postmortems | — |

## How the phases build on each other

```
C + CS:APP ─────► OS internals ─────► Networking ─────► Go + containers ─────► Platform
 pointers,         processes, fds,     sockets, TCP,     namespaces, cgroups,   K8s = all of the
 memory, asm,      VM, threads,        netns, veth,      overlayfs, veth +      left, automated
 linking           filesystems         netfilter         bridge, OCI            and declarative
     │                  │                   │
     └──── Pico 2 ──────┴───── Pico 2 W ────┘
     bare metal, MMIO,    interrupts, dual    lwIP, MQTT
     linker scripts       core, DMA
```

## Projects you will have built by month 18

- [ ] `wc`, `cat` and `grep` clones in C (sanitizer-clean)
- [ ] CS:APP Data Lab and Bomb Lab solved
- [ ] A memory allocator (`malloc`/`free`) with a segregated free list
- [ ] An `LD_PRELOAD` malloc tracer
- [ ] A Unix shell: pipes, redirection, signals
- [ ] A thread pool with a bounded queue (TSan-clean)
- [ ] An `ls -l` / `du` clone using raw syscalls
- [ ] Two xv6 labs and a Linux kernel module
- [ ] A multi-client chat server using `epoll`
- [ ] An HTTP/1.1 static file server
- [ ] A DNS resolver from scratch
- [ ] Container networking built by hand with `ip` and `nft`
- [ ] A userspace TCP/IP stack that answers `ping` (stretch: TCP handshake)
- [ ] A production-style Go service (metrics, health checks, graceful shutdown)
- [ ] A container runtime in Go
- [ ] Terraform-managed Azure infrastructure with a PR-driven pipeline
- [ ] Kubernetes the Hard Way, completed
- [ ] A Kubernetes operator in Go
- [ ] SLO-based alerting for your service
- [ ] A GitOps-managed homelab platform (the capstone)
- [ ] CKA certification
