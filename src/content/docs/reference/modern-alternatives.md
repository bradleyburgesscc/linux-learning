---
title: Modern alternatives
description: Where the books and courses in this plan show older techniques, what is used today, and where to learn the newer thing.
sidebar:
  order: 3
---

Several of the best resources in this plan are a few years old. The fundamentals they teach haven't changed, but some techniques have newer replacements. Learn the version in the book first (it's usually simpler, and the newer one builds on it), then look at the current one.

## Linux systems programming

| In the material | Used today | Where to learn it |
|---|---|---|
| `select` / `poll` for many connections (CS:APP ch. 12, Beej) | **`epoll`** on Linux (`kqueue` on BSD and macOS): the kernel tells you which of thousands of sockets are ready, without rescanning all of them. Behind nginx, Node.js and the Go runtime. | `epoll(7)` on [man7.org](https://man7.org/linux/man-pages/man7/epoll.7.html). [Build Your Own Redis](https://build-your-own.org/redis/) (Phase 3) uses `poll` but explains when to switch to `epoll`. |
| | **`io_uring`** (Linux 5.1+): fully asynchronous I/O through shared ring buffers between your program and the kernel. Newer, and still maturing. | [Lord of the io_uring](https://unixism.net/loti/); [liburing](https://github.com/axboe/liburing) |
| `signal()` and classic signal handlers (CS:APP ch. 8) | **`sigaction()`**, and **`signalfd`**, which turns signals into a file descriptor you can read from an event loop. | `sigaction(2)`, `signalfd(2)` on [man7.org](https://man7.org/linux/man-pages/) |
| POSIX semaphores for synchronisation (CS:APP ch. 12) | Mutexes and condition variables, and **C11 atomics** (`<stdatomic.h>`); futexes underneath. | OSTEP ch. 28–30; [*Rust Atomics and Locks*](https://marabos.nl/atomics/) (its hardware chapters apply to any language) |
| A heap grown with `sbrk` (CS:APP ch. 9, Malloc Lab) | `mmap` for large allocations, plus per-thread arenas: glibc malloc, jemalloc, [mimalloc](https://github.com/microsoft/mimalloc). | [glibc MallocInternals](https://sourceware.org/glibc/wiki/MallocInternals) |
| Copying file data through user space | Zero-copy: `sendfile`, `splice`. | `sendfile(2)`, `splice(2)` |
| cgroups v1 (older blog posts) | **cgroups v2**, the unified hierarchy; the default on current distributions and Kubernetes. | [Kernel docs: Control Group v2](https://docs.kernel.org/admin-guide/cgroup-v2.html) |

## Tools

| In the material | Used today | Where to learn it |
|---|---|---|
| `gprof` (CS:APP ch. 5) | **`perf`**, **flame graphs**, **eBPF**/**bpftrace**. | [Brendan Gregg: perf](https://www.brendangregg.com/perf.html), [flame graphs](https://www.brendangregg.com/flamegraphs.html), [bpftrace one-liners](https://github.com/bpftrace/bpftrace/blob/master/docs/tutorial_one_liners.md) |
| Valgrind for memory errors (in many C tutorials) | Valgrind is still useful, but **AddressSanitizer** and **UndefinedBehaviorSanitizer** (`-fsanitize=address,undefined`) are faster and built into GCC and Clang. | [Clang AddressSanitizer docs](https://clang.llvm.org/docs/AddressSanitizer.html) |
| `make` (CS:APP labs, small projects) | `make` is fine for small projects; larger C projects use **CMake** or Meson. The Pico SDK uses CMake. | [CMake tutorial](https://cmake.org/cmake/help/latest/guide/tutorial/index.html) |

## C and the machine

| In the material | Used today | Where to learn it |
|---|---|---|
| C89 (K&R) | **C11, C17, C23**: bool, static asserts, atomics, `_Generic`, `nullptr`, `typeof` and more. | [cppreference: C](https://en.cppreference.com/w/c); [*Modern C*](https://gustedt.gitlabpages.inria.fr/modern-c/) |
| x86-64 only (CS:APP ch. 3) | **ARM64 (AArch64)** is everywhere too: your Pi, Apple Silicon, AWS Graviton. RISC-V is growing (your Pico 2 has RISC-V cores). | [Compiler Explorer](https://godbolt.org/): compile the same code for x86-64, ARM64 and RISC-V and compare |
| Stack canaries, NX, ASLR (CS:APP 3.10) | Still used, plus control-flow integrity, hardware shadow stacks, and memory-safe languages (Rust, Go). | [Beyond: Rust](../../beyond/side-quests/) |

## Networking

| In the material | Used today | Where to learn it |
|---|---|---|
| HTTP/1.0 (CS:APP's TINY) | HTTP/1.1 keep-alive, **HTTP/2** (multiplexed streams), **HTTP/3** over **QUIC** (UDP-based, TLS built in). | [HTTP/3 explained](https://http3-explained.haxx.se/); [*High Performance Browser Networking*](https://hpbn.co/) for HTTP/2 |
| IPv4 examples | **IPv6** and dual-stack. CS:APP 3e already uses `getaddrinfo`, which handles both. | Kurose & Ross ch. 4 |
| iptables | **nftables** (and eBPF-based dataplanes such as Cilium in Kubernetes). | [nftables wiki](https://wiki.nftables.org/), [Cilium docs](https://docs.cilium.io/) |

## Go, containers and platform

| In the material | Used today | Where to learn it |
|---|---|---|
| *The Go Programming Language* (2015) | Generics (Go 1.18+), modules, `log/slog`. Hence *Learning Go* 2e as the spine. | *Learning Go*, 2e |
| Kubernetes Ingress | **Gateway API**. | [Gateway API](https://gateway-api.sigs.k8s.io/) |
| Terraform (BSL licence since 2023) | Terraform is still the most widely used; **OpenTofu** is the open-source fork. | [OpenTofu](https://opentofu.org/) |
| AZ-400 certification | Retiring 1 Feb 2027; the successor is listed on the same Microsoft Learn page. | [Azure track](../../tracks/azure/) |
