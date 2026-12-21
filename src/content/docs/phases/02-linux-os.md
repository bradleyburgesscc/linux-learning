---
title: "Phase 2: Linux and OS internals"
description: "Processes, concurrency, filesystems, xv6, the Linux kernel and its plumbing: OSTEP, TLPI, MIT 6.1810."
sidebar:
  order: 2
---

**13 weeks · ~78 h · months 3–6**

Covers: processes, signals, scheduling, virtual memory from the OS side, threads and synchronisation, filesystems and crash consistency, system calls, kernel modules, boot, systemd, performance tools.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1 | ★ [**OSTEP**](https://pages.cs.wisc.edu/~remzi/OSTEP/) | Ch. 4–6 (the process, the process API, limited direct execution), plus the ch. 5 homework from [ostep-homework](https://github.com/remzi-arpacidusseau/ostep-homework). | 4 |
| 1 | **CS:APP** ch. 8 | Exceptional control flow: processes and signals. | 3 |
| 2–3 | [OSTEP projects: processes-shell](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/processes-shell) (`wish`) *or* CS:APP **Shell Lab** | `wish` has a test suite; Shell Lab focuses more on job control and signals. | 10 |
| 2–3 | **TLPI** | Reference while building: ch. 20–22 (signals), 24–28 (process creation, exec, wait), 34 (process groups and job control), 44 (pipes). | 2 |
| 4 | **OSTEP** | Ch. 7–9 (scheduling); ch. 13–23 (memory virtualization), skimming what CS:APP ch. 9 already covered. | 6 |
| 5–6 | **OSTEP** | Ch. 26–33 (concurrency), plus the ch. 26–28 homework. | 6 |
| 5–6 | **CS:APP** ch. 12 | Concurrent programming. | 2 |
| 5–6 | [OSTEP projects: concurrency-pzip](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/concurrency-pzip) | Parallel zip with pthreads. | 6 |
| 7–8 | **OSTEP** | Ch. 36–37 and 39–42 (I/O devices, disks, files and directories, FS implementation, FFS, crash consistency). | 6 |
| 7–8 | **CS:APP** ch. 10, **TLPI** ch. 4–5, 13–15, 18 | System-level I/O; file I/O, buffering, file systems, file attributes, directories. | 4 |
| 9–10 | [**MIT 6.1810**](https://pdos.csail.mit.edu/6.1810/) | The xv6 book ch. 1–4 (interfaces, organization, page tables, traps and system calls), with the matching lectures. | 6 |
| 9–10 | MIT 6.1810 labs | **Xv6 and Unix utilities**, **System calls**. | 8 |
| 11 | [How to quickly build a trimmed Linux kernel](https://docs.kernel.org/admin-guide/quickly-build-trimmed-linux.html) (kernel docs); [KernelNewbies: KernelBuild](https://kernelnewbies.org/KernelBuild) | Build and boot your own kernel. | 2 |
| 11 | [The Linux Kernel Module Programming Guide](https://sysprog21.github.io/lkmpg/) | Through the `/proc` and character device chapters, running the examples. | 4 |
| 11 | [linux-insides](https://github.com/0xAX/linux-insides) *(optional)* | Booting, or the system calls chapters. | — |
| 12 | *How Linux Works*, 3e (Ward) | The boot, user-space start (systemd) and devices chapters. | 3 |
| 12 | [Linux Performance Analysis in 60,000 Milliseconds](https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55) and [Brendan Gregg's Linux performance page](https://www.brendangregg.com/linuxperf.html) | Read the article; use the tool diagrams as a map. | 2 |
| 12 | [bpftrace one-liners tutorial](https://github.com/bpftrace/bpftrace/blob/master/docs/tutorial_one_liners.md) | All of it. | 1 |
| 13 | Buffer / review | — | — |

## Projects

- [ ] OSTEP `wish` shell (or Shell Lab)
- [ ] OSTEP concurrency-pzip
- [ ] 6.1810 Xv6 and Unix utilities lab
- [ ] 6.1810 System calls lab
- [ ] LKMPG example modules

## Alternatives and companions

| Resource | Notes |
|---|---|
| [OSTEP projects](https://github.com/remzi-arpacidusseau/ostep-projects) | More projects to choose from: concurrency-mapreduce, filesystems-checker, the xv6 ones. |
| MIT 6.1810 Page tables, Traps and Copy-on-write labs | Harder. Good for buffer weeks. |
| *Systems Performance*, 2e (Gregg) | The full book behind the performance page. |
| [man7.org man pages](https://man7.org/linux/man-pages/) | Sections 2 (syscalls) and 7 (overviews: `signal(7)`, `pipe(7)`, `epoll(7)`…). |
| [Linux From Scratch](https://www.linuxfromscratch.org/) | See [Beyond](../../beyond/side-quests/). |
