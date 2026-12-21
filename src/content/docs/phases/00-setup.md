---
title: "Phase 0: Setup"
description: One week to set up the toolchain, the lab machines and the habits.
sidebar:
  order: 0
---

**1 week · ~6 hours.** The aim is that nothing in Phase 1 is blocked by tooling.

## Buy or borrow

- [ ] ***Computer Systems: A Programmer's Perspective*** (CS:APP), 3rd ed., Bryant & O'Hallaron. **Get the North American edition.** The authors warn that the Global Edition's practice and homework problems contain many errors. Second-hand copies are fine. This is the most important book in the curriculum.
- [ ] ***The Linux Programming Interface*** (TLPI), Kerrisk. Needed from Phase 2; it's a reference, not something you read cover to cover.
- [ ] A **Pico 2 W** and a **Debug Probe**, if you're starting the hobby track now. See the [hardware list](../../reference/hardware/).

Everything else in Phases 1–3 is free online. See the [bookshelf](../../reference/bookshelf/) for the full list and costs.

## Toolchain (Debian, x86-64)

- [ ] `sudo apt install build-essential gdb valgrind clang clang-tools strace ltrace manpages-dev manpages-posix-dev bear`
- [ ] Check that sanitizers work: compile `int main(){int a[2]; return a[2];}` with `-fsanitize=address,undefined -g` and read the report.
- [ ] Set up your editor for C: `clangd`, plus `bear -- make` to generate `compile_commands.json`.
- [ ] A VM setup you're comfortable breaking: `libvirt` + `virt-manager`, or plain QEMU. You'll need it for kernel work and Kubernetes the Hard Way.
- [ ] Bookmark [Compiler Explorer](https://godbolt.org/). You'll use it constantly in Phase 1.

## Lab machines

- [ ] **Your server:** inventory what runs on it and how it's configured. Get the configs into a git repo if they aren't already.
- [ ] **Pi 4:** fresh Raspberry Pi OS Lite (64-bit) or Debian arm64. SSH keys only, on a static IP or DHCP reservation. This is your ARM64 test box and, later, a Kubernetes node.

## Habits

- [ ] Create the projects repo (`down-the-stack-projects`) with a `log/` folder.
- [ ] Block out your three sessions in your calendar. Treat them like meetings.
- [ ] Write log entry #1: why you're doing this and what "done" looks like in 18 months. You'll want to reread it around month 7.

## Warm-up (if there's time left)

- [ ] Watch the first lecture of CMU 15-213 *Introduction to Computer Systems* (the Fall 2015 recordings by Bryant & O'Hallaron are on YouTube; search for "CMU 15-213 Fall 2015").
