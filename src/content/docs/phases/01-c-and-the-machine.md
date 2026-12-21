---
title: "Phase 1: C and the machine"
description: "C, data representation, x86-64, linking and virtual memory: CS:APP and its labs."
sidebar:
  order: 1
---

**13 weeks · ~78 h · months 0–3**

Covers: C, data representation, x86-64 assembly, linking, the memory hierarchy, virtual memory, dynamic allocation.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1–2 | ★ [Beej's Guide to C Programming](https://beej.us/guide/bgc/) | Part 1 (tutorial). Skim what you already know; slow down on pointers, arrays, strings, structs, manual memory allocation, multi-file projects. | 8 |
| 1–2 | [OSTEP projects: initial-utilities](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/initial-utilities) | `wcat`, `wgrep`, `wzip`, `wunzip`, with the provided tests. | 4 |
| 3–4 | ★ **CS:APP** ch. 2 and the matching 15-213 lectures | Data representation: integers, two's complement, floating point. Do the practice problems (solutions are at the end of each chapter). | 7 |
| 3–4 | CS:APP **Data Lab** | — | 5 |
| 5–7 | ★ **CS:APP** ch. 3 and the matching lectures | Machine-level programs: control, procedures, data, buffer overflows. | 10 |
| 5–7 | CS:APP **Bomb Lab** | Use with [Beej's GDB guide](https://beej.us/guide/bggdb/) and [Compiler Explorer](https://godbolt.org/). | 8 |
| 5–7 | CS:APP **Attack Lab** *(optional)* | — | 6 |
| 8 | **CS:APP** ch. 6 *(skim)* and ch. 7 | Memory hierarchy and locality; linking, including 7.12 (position-independent code) and 7.13 (library interpositioning). | 6 |
| 9–10 | **CS:APP** ch. 9 and the matching lectures | Virtual memory and dynamic memory allocation. | 9 |
| 11–12 | CS:APP **Malloc Lab** | — | 14 |
| 13 | Buffer / review | — | — |

All CS:APP labs: [self-study handouts](http://csapp.cs.cmu.edu/3e/labs.html). Lectures: CMU 15-213 Fall 2015 recordings by the book's authors (YouTube).

## Projects

- [ ] OSTEP initial-utilities
- [ ] Data Lab
- [ ] Bomb Lab
- [ ] Attack Lab *(optional)*
- [ ] Malloc Lab

## Alternatives and companions

| Resource | Notes |
|---|---|
| [*Modern C*](https://gustedt.gitlabpages.inria.fr/modern-c/) (Gustedt, free) | Instead of Beej if you want something more rigorous and modern (C17/C23). Has exercises ("challenges"). |
| *Effective C* (Seacord) | Undefined behaviour and secure C. |
| *The C Programming Language* (Kernighan & Ritchie) | The classic. Its exercises are a good alternative to OSTEP's initial-utilities. |
| [Nand2Tetris](https://www.nand2tetris.org/) | If you want to go below CS:APP, to gates and CPUs. See [Beyond](../../beyond/side-quests/). |
