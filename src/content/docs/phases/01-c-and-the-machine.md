---
title: "Phase 1: C and the machine"
description: "C, data representation, x86-64, linking and virtual memory: CS:APP, with C projects throughout."
sidebar:
  order: 1
---

**13 weeks · ~78 h · months 0–3**

**Spine:** Beej's C guide to get started, then ***Computer Systems: A Programmer's Perspective*** (CS:APP), 3e, with the CMU 15-213 lectures.

**Code:** OSTEP's command-line utilities, a text editor, and your own memory allocator.

Covers: C, data representation, x86-64 assembly, linking, the memory hierarchy, virtual memory, dynamic allocation.

:::note[CS:APP edition]
The **Global Edition** is fine. Its practice and homework problems were rewritten by the publisher and contain many errors (see the [authors' errata page](http://csapp.cs.cmu.edu/3e/errata.html)), but this plan doesn't use them. The chapter text is the same. Your check on understanding is the lectures, and the labs come from the [CS:APP website](http://csapp.cs.cmu.edu/3e/labs.html), not the book.
:::

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1–2 | ★ [Beej's Guide to C Programming](https://beej.us/guide/bgc/) | Part 1 (tutorial). Skim what you already know; slow down on pointers, arrays, strings, structs, manual memory allocation, multi-file projects. | 8 |
| 1–2 | **Project:** [OSTEP projects: initial-utilities](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/initial-utilities) | `wcat`, `wgrep`, `wzip`, `wunzip`, with the provided tests. | 4 |
| 3–4 | ★ **CS:APP** ch. 1–2 and the matching 15-213 lectures | A tour of the system; data representation: integers, two's complement, floating point. | 7 |
| 3–7 | **Project:** [Build Your Own Text Editor](https://viewsourcecode.org/snaptoken/kilo/) | The whole tutorial: a small text editor in C (based on antirez's kilo), covering terminal raw mode, escape sequences, file I/O, dynamic buffers, search and syntax highlighting. | 16 |
| 5–7 | ★ **CS:APP** ch. 3 and the matching lectures | Machine-level programs: control, procedures, data, buffer overflows. Use [Compiler Explorer](https://godbolt.org/) to look at what your editor code compiles to. | 10 |
| 8 | ★ **CS:APP** ch. 6 *(skim)* and ch. 7 | Memory hierarchy and locality; linking, including 7.12 (position-independent code) and 7.13 (library interpositioning: build and run the book's examples). | 6 |
| 9–10 | ★ **CS:APP** ch. 9 and the matching lectures | Virtual memory and dynamic memory allocation. | 9 |
| 10–12 | **Project:** CS:APP **Malloc Lab** | Your own `malloc`/`free`/`realloc`. The self-study handout may not include the full trace set; it's mirrored on GitHub. | 16 |
| 13 | Buffer / review | — | — |

Lectures: CMU 15-213 Fall 2015 recordings by the book's authors (YouTube). Chapters 4 and 5 are skipped. CS:APP continues in Phase 2 (ch. 8, 10, 12) and Phase 3 (ch. 11).

## Projects

- [ ] OSTEP initial-utilities
- [ ] Build Your Own Text Editor
- [ ] Malloc Lab

## Where the material is dated

See [Modern alternatives](../../reference/modern-alternatives/). For this phase: `gprof` → `perf` and flame graphs; `sbrk`-based heaps → `mmap` and per-thread arenas; x86-64 only → ARM64 is now common too; Valgrind → also AddressSanitizer.

## Alternatives and companions

| Resource | Notes |
|---|---|
| [*Modern C*](https://gustedt.gitlabpages.inria.fr/modern-c/) (Gustedt) | For writing C rigorously and idiomatically (C17/C23). Read it slowly alongside the spine. |
| *Effective C*, 2e (Seacord) | Undefined behaviour and secure C. |
| [*Dive into Systems*](https://diveintosystems.org/) (free) | A gentler alternative to CS:APP with similar scope. |
| [Nand2Tetris](https://www.nand2tetris.org/) | If you want to go below CS:APP, to gates and CPUs. See [Beyond](../../beyond/side-quests/). |

## Going further

More C, for after this phase or whenever you want a bigger C project. Both build a programming language, which is also the best cure for being intimidated by languages.

| Resource | What you build | ~h |
|---|---|---|
| [Build Your Own Lisp](https://buildyourownlisp.com/) (Daniel Holden, free online) | A small Lisp in C: parsing, evaluation, manual memory management. The shorter of the two. | 30–40 |
| [*Crafting Interpreters*](https://craftinginterpreters.com/) (Robert Nystrom, free online) | Part II: a tree-walking interpreter in Java. Part III: a bytecode virtual machine in C, with closures, classes and a garbage collector. | 80–100 |

Both also appear in [Beyond month 18](../../beyond/side-quests/).
