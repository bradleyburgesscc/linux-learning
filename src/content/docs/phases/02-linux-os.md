---
title: "Phase 2: Linux and OS internals"
description: Processes, memory, concurrency and filesystems through OSTEP, TLPI and xv6, then the real Linux kernel and its plumbing.
sidebar:
  order: 2
---

**13 weeks · ~78 hours · months 3–6**

## Why this phase exists

You've used Linux for 15 years. This phase is about **the layer under the command line**: what `fork` actually copies, what a file descriptor is inside the kernel, why a process is a zombie, what `fsync` promises, and how a system call crosses into the kernel. It's also the foundation for containers. Namespaces and cgroups are just extra features on top of processes.

## Primary resources

| Resource | Use |
|---|---|
| [**OSTEP**](https://pages.cs.wisc.edu/~remzi/OSTEP/) (*Operating Systems: Three Easy Pieces*, free) | The spine. Clear, funny and well paced. |
| [OSTEP homework](https://github.com/remzi-arpacidusseau/ostep-homework) and [projects](https://github.com/remzi-arpacidusseau/ostep-projects) | Simulators to play with, and project specs with test scripts. |
| **CS:APP** ch. 8, 10 and 12 | Exceptional control flow, system I/O, concurrent programming. |
| **TLPI** (Kerrisk) | The reference for every syscall you use. Chapters are listed per week below. |
| [MIT 6.1810](https://pdos.csail.mit.edu/6.1810/) (Operating System Engineering) | The xv6 book and labs: a small Unix you can read in full and modify. |
| [The Linux Kernel Module Programming Guide](https://sysprog21.github.io/lkmpg/) | Your first kernel code. |
| *How Linux Works*, 3rd ed. (Ward) | Optional gap-filler for boot, systemd, devices and udev. |
| [Brendan Gregg's Linux performance page](https://www.brendangregg.com/linuxperf.html) | Tool maps and one-liners. *Systems Performance* (2nd ed.) is the full book. |

## Week by week

### Week 1: Processes

- **Read:** OSTEP ch. 4–6 (the process, the process API, limited direct execution). CS:APP ch. 8.1–8.5. TLPI ch. 24–28 as reference.
- **Do:** OSTEP ch. 5 homework (the `fork` and `exec` simulator, then real code). `strace -f` a shell running `ls | wc -l` and identify every `clone`, `pipe`, `dup2`, `execve` and `wait4` call.

### Weeks 2–3: Build a shell

- **Build:** the **`wish` shell** from the [OSTEP processes-shell project](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/processes-shell) (it has a test suite), extended with **pipes** (`a | b | c`). Alternatively, use CS:APP's **Shell Lab** (`tsh`), which focuses on job control and signals.
- *(stretch)* Job control: `fg`, `bg`, Ctrl-Z and process groups. Read TLPI ch. 34 first.
- **Read alongside:** CS:APP ch. 8.5–8.8 on signals. Learn what async-signal-safe means and why `printf` in a signal handler is a bug.

### Week 4: Scheduling and memory, the OS side

- **Read:** OSTEP ch. 7–9 (scheduling), skimmed; ch. 13–23 (memory virtualization), skimmed where CS:APP ch. 9 already covered it. Focus on paging, swapping and the replacement policy.
- **Do:** `fork` a process that allocates 1 GB, then write to it in the child. Watch the copy-on-write cost with `perf stat`. Compare `ps -o rss,vsz`. Read `/proc/PID/smaps` for one process.

### Weeks 5–6: Concurrency

- **Read:** OSTEP ch. 26–33 (threads, locks, condition variables, semaphores, concurrency bugs, event-based concurrency). CS:APP ch. 12.
- **Do:** OSTEP ch. 26–28 homework (the `x86.py` race simulator is very instructive).
- **Build:** a **thread pool with a bounded work queue** in C using pthreads (mutex plus two condition variables). Use it to parallelise something real, such as hashing every file in a directory tree. It must be clean under `-fsanitize=thread`.

### Weeks 7–8: Persistence and filesystems

- **Read:** OSTEP ch. 36–37 and 39–43 (I/O devices, disks, the file and directory API, FS implementation, FFS, crash consistency and journaling). CS:APP ch. 10. TLPI ch. 4–5, 13–15 and 18 as reference.
- **Do:** on a loopback ext4 image (`dd`, `mkfs.ext4`, `mount -o loop`), use `debugfs` to look at inodes and directory entries. Delete a file and find its blocks.
- **Build:** an **`ls -l` clone** (permissions, links, owner, size, mtime) and a **`du` clone** using `opendir`, `readdir`, `lstat` and `openat`. Handle symlinks properly.
- **Understand:** fd table → open file description → inode. Then explain what happens to a shared offset after `fork`, and why `O_APPEND` exists.

### Weeks 9–10: xv6, a complete Unix you can read

- **Read:** the xv6 book (on the 6.1810 site), ch. 1–4: OS interfaces, organization, page tables, traps and system calls. **Watch:** the matching 6.1810 lectures if you like video.
- **Build:** 6.1810 **Lab: Xv6 and Unix utilities** and **Lab: system calls**. These involve adding a syscall to a real kernel and tracing a syscall from user space to kernel and back.
- *(stretch)* **Lab: page tables** or **Lab: copy-on-write fork**. These are hard; save them for a buffer week or later.
- xv6 runs on **RISC-V**. That's a bonus: you'll have seen x86-64, AArch64 (Pi 4, Pico 2) and RISC-V (the Pico 2's other cores) by the end of the year.

### Week 11: The real kernel

- **Do:** build a Linux kernel from source with a small config (`make defconfig`, or `tinyconfig` plus what you need) and boot it in QEMU with a BusyBox initramfs.
- **Build:** kernel modules from the LKMPG: hello world, then a `/proc` entry, then a simple character device you can `cat` and `echo` into.
- **Read:** pick two chapters of [linux-insides](https://github.com/0xAX/linux-insides) that interest you (the booting or syscall chapters are good).

### Week 12: Linux plumbing and observability

- **Boot:** UEFI → bootloader → kernel → initramfs → systemd. `systemd-analyze blame`, `critical-chain`.
- **systemd:** write units for a real service on your server, using `Restart=`, `DynamicUser=`, hardening options (`ProtectSystem=`, `PrivateTmp=`, etc.) and timers instead of cron. Learn `journalctl` properly.
- **cgroups v2 and namespaces, first look:** `systemd-cgls`, `systemd-run --scope -p MemoryMax=50M`, `unshare --pid --fork --mount-proc bash`. (These come back in depth in Phase 4.)
- **Observability:** read [Linux Performance Analysis in 60,000 Milliseconds](https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55). Practise `strace -c`, `perf top`, `perf record` and a few [`bpftrace`](https://github.com/bpftrace/bpftrace) one-liners.

### Week 13: Consolidate and homelab

- [Homelab track](../../tracks/homelab/) Phase 2 tasks: rebuild your server's config from Ansible from scratch, using your new systemd units.
- Write a README for the shell and the thread pool.

## Checkpoints

- [ ] Explain everything that happens when you type `ls | wc -l` and press Enter, syscall by syscall.
- [ ] Why does Unix separate `fork` and `exec`? What do `posix_spawn` and `vfork` exist for?
- [ ] What is a zombie? What is an orphan? Who reaps them, and why does this matter for PID 1 in a container?
- [ ] What happens, mechanically, on a system call? (trap instruction, mode switch, syscall table, return)
- [ ] File descriptor vs. open file description vs. inode. What does `dup2` change?
- [ ] Process vs. thread on Linux, in terms of `clone` flags.
- [ ] Mutex vs. spinlock vs. condition variable vs. semaphore. When would you use each?
- [ ] What does `fsync` guarantee? What does journaling protect against?
- [ ] What does load average actually measure on Linux?
- [ ] A process is slow. Name the first five commands you run and what each one tells you.
