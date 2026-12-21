---
title: Down the Stack
description: An 18-month, ~6 hours/week curriculum from C and the machine, through Linux and networking, to Go and platform engineering.
---

A self-directed curriculum for a working software engineer who wants to:

1. **Understand Linux all the way down**: processes, memory, filesystems, the kernel boundary.
2. **Understand networking properly**: from Ethernet frames to Kubernetes Services.
3. **Stop being intimidated by any language or concept**, by understanding the machine every language runs on.
4. **Be ready to pivot into platform, infra or SRE work in about 18 months**, without closing the door on systems programming.
5. **Have fun with microcontrollers** on the side.

## The idea

Most platform engineers learn from the top down: Kubernetes, Terraform, YAML. When something breaks below that layer, they're stuck. This curriculum goes the other way. It starts with **C and the machine**, then **the OS**, then **the network**, and only then **containers, Kubernetes and the cloud**. By the time you reach Kubernetes, there is nothing magic left: a container is namespaces plus cgroups plus an overlay filesystem, and a Service is some netfilter rules.

That depth is what you're aiming for. But depth alone won't get you hired, so two practical threads run alongside the whole way:

- **[Homelab track](tracks/homelab/):** your server and Pi 4 grow with each phase until they're a small, GitOps-managed platform.
- **[Work track](tracks/work/):** a sequence of increasingly infra-flavoured asks at your day job (Azure and Azure DevOps), so you have real experience to point to.

## Budget

**~6 hours a week × 78 weeks ≈ 470 hours.** That isn't much, so the curriculum makes cuts: it picks chapters, not whole books; it has two or three hard projects per phase, not ten; and it marks optional material clearly. It includes **9 buffer weeks** for life, illness and rabbit holes.

| # | Phase | Weeks | ~Hours |
|---|---|---|---|
| 0 | [Setup](phases/00-setup/) | 1 | 6 |
| 1 | [C and the machine](phases/01-c-and-the-machine/) | 13 | 78 |
| 2 | [Linux and OS internals](phases/02-linux-os/) | 13 | 78 |
| 3 | [Networking](phases/03-networking/) | 12 | 72 |
| 4 | [Go and containers from scratch](phases/04-go-containers/) | 8 | 48 |
| 5 | [Platform engineering](phases/05-platform/) | 16 | 96 |
| 6 | [Capstone and the pivot](phases/06-capstone-pivot/) | 6 | 36 |
| | Buffer | 9 | — |
| | **Total** | **78** | **~414 + slack** |

Microcontrollers ([Pico 2 track](tracks/microcontrollers/)) are **hobby time and not part of the 6 hours**. Each milestone is timed to reuse what the main path just taught you. [Beyond month 18](beyond/side-quests/) covers Rust, *Crafting Interpreters*, distributed systems and more.

## Start

1. Read [How to use this guide](start/how-to-use/) (10 minutes).
2. Skim the [Roadmap](start/roadmap/).
3. Do [Phase 0](phases/00-setup/).
