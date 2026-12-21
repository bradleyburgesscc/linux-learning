---
title: "Phase 1: Computer systems (C and Linux)"
description: "One spine, CS:APP plus its lecture series, read straight through, with a C project at every stage."
sidebar:
  order: 1
---

**26 weeks · ~156 h · months 0–6**

**Spine:** ***Computer Systems: A Programmer's Perspective*** (CS:APP), 3e, with the CMU 15-213 Fall 2015 lecture recordings by the authors (YouTube). Read it in order: ch. 1–3 and 6–12; chapters 4–5 are skipped.

**Code:** a C warm-up project, then the CS:APP labs that are real programs. Each comes with a test driver.

:::note[Which edition]
The Global Edition is fine for this plan. Its practice and homework problems were rewritten by the publisher and contain many errors (see the [authors' errata page](http://csapp.cs.cmu.edu/3e/errata.html)), but this plan skips those problems. The chapter text is the same, and the labs come from the [CS:APP website](http://csapp.cs.cmu.edu/3e/labs.html), not the book.
:::

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1–2 | [Beej's Guide to C Programming](https://beej.us/guide/bgc/) | The tutorial part. Skim what you already know; slow down on pointers, arrays, strings, structs, memory allocation, multi-file programs. | 10 |
| 3–6 | **Project:** [Build Your Own Text Editor](https://viewsourcecode.org/snaptoken/kilo/) | The whole tutorial: about 1,000 lines of C, covering terminal raw mode, escape sequences, file I/O and dynamic buffers. | 16 |
| 3–4 | ★ **CS:APP** ch. 1–2 and lectures | A tour of the system; how integers and floats are stored. | 8 |
| 5–8 | ★ **CS:APP** ch. 3 and lectures | What C compiles to on x86-64. Use [Compiler Explorer](https://godbolt.org/) to look at your own editor code. | 12 |
| 9 | ★ **CS:APP** ch. 6 *(skim)* and 7 | The memory hierarchy; linking, shared libraries, interpositioning (7.13). | 6 |
| 10–12 | ★ **CS:APP** ch. 8 and lectures | Processes, `fork`/`exec`, signals. | 6 |
| 10–12 | **Project:** CS:APP **Shell Lab** | A Unix shell with job control. | 12 |
| 13–17 | ★ **CS:APP** ch. 9 and lectures | Virtual memory, `mmap`, dynamic memory allocation. | 8 |
| 14–17 | **Project:** CS:APP **Malloc Lab** | Your own `malloc`/`free`/`realloc`. The self-study handout may not include the full trace set; it's mirrored on GitHub. | 18 |
| 18–19 | ★ **CS:APP** ch. 10–11 and lectures | Unix I/O and file descriptors; sockets, HTTP. | 6 |
| 18–19 | **Project:** the **TINY web server** (CS:APP 11.6) | Build it from the book and get it serving pages. | 4 |
| 18–19 | [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) ch. 39–42 *(gap-filler)* | How filesystems are built: files and directories, implementation, crash consistency. CS:APP only covers the API side. | 4 |
| 20–23 | ★ **CS:APP** ch. 12 and lectures | Concurrency: processes, I/O multiplexing, threads, synchronisation. | 6 |
| 20–23 | [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) ch. 28–30 *(gap-filler)* | How locks and condition variables work. | 4 |
| 20–23 | **Project:** CS:APP **Proxy Lab** | A concurrent, caching HTTP proxy. | 16 |
| 24–25 | *How Linux Works*, 3e (Ward) | The boot, user space start-up (systemd) and devices chapters: the Linux plumbing CS:APP doesn't cover. | 5 |
| 24–25 | [Linux Performance Analysis in 60,000 Milliseconds](https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55), [bpftrace one-liners tutorial](https://github.com/bpftrace/bpftrace/blob/master/docs/tutorial_one_liners.md) | Modern Linux observability. | 3 |
| 26 | Buffer | — | — |

## Projects

- [ ] Build Your Own Text Editor
- [ ] Shell Lab
- [ ] Malloc Lab
- [ ] TINY web server
- [ ] Proxy Lab

## Where the spine is dated

See [Modern alternatives](../../reference/modern-alternatives/). The main ones for this phase: `select` → **`epoll`** and `io_uring` (ch. 12), `gprof` → **`perf`** and flame graphs (ch. 5), `sbrk` heaps → `mmap` plus arenas (ch. 9), x86-64 → **ARM64** is now common too.

## Alternatives and companions

| Resource | Notes |
|---|---|
| [*Dive into Systems*](https://diveintosystems.org/) (free) | A gentler alternative spine with similar scope. |
| [*Modern C*](https://gustedt.gitlabpages.inria.fr/modern-c/) (Gustedt) | If you want to write C rigorously and idiomatically. Read it slowly alongside the spine. |
| [OSTEP projects](https://github.com/remzi-arpacidusseau/ostep-projects) | `processes-shell` (`wish`) is an alternative to Shell Lab, with its own tests. |
| *The Linux Programming Interface* (Kerrisk) | A reference for any syscall. Not for reading cover to cover. |

## Going further

More C, for after this phase or whenever you want a bigger C project. Both build a programming language, which is also the best cure for being intimidated by languages.

| Resource | What you build | ~h |
|---|---|---|
| [Build Your Own Lisp](https://buildyourownlisp.com/) (Daniel Holden, free online) | A small Lisp in C: parsing, evaluation, manual memory management. The shorter of the two. | 30–40 |
| [*Crafting Interpreters*](https://craftinginterpreters.com/) (Robert Nystrom, free online) | Part II: a tree-walking interpreter in Java. Part III: a bytecode virtual machine in C, with closures, classes and a garbage collector. | 80–100 |

Both also appear in [Beyond month 18](../../beyond/side-quests/).
