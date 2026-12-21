---
title: "Phase 1: C and the machine"
description: Learn C as a tool for understanding the machine (memory, assembly, linking and virtual memory) through CS:APP and its labs.
sidebar:
  order: 1
---

**13 weeks · ~78 hours · months 0–3**

## Why this phase exists

You don't need to become a C language lawyer. You need C as a way to **see the machine**: what a pointer really is, how a struct is laid out, what a function call does to the stack, why `i + 1 > i` can be false, what the linker does, and what virtual memory gives you. After this phase, C#, Java, Go and Rust stop being black boxes. You'll be able to imagine roughly what each one compiles down to.

## Primary resources

| Resource | Use |
|---|---|
| **CS:APP 3e** (book) | The spine. Chapters 1–3, 6 (skim), 7 and 9 in this phase. Chapters 8, 10 and 12 come in Phase 2; chapter 11 in Phase 3. |
| [CS:APP lab assignments](http://csapp.cs.cmu.edu/3e/labs.html) | Self-study handouts for each lab. These are the real point of the course. |
| CMU 15-213 lectures (Fall 2015 recordings, YouTube) | Lectures given by the book's authors. Watch at 1.25–1.5×. |
| [Beej's Guide to C Programming](https://beej.us/guide/bgc/) | Fast, friendly C for people who already program. |
| [Beej's Quick Guide to GDB](https://beej.us/guide/bggdb/) | Short; read it before the Bomb Lab. |
| [Modern C](https://gustedt.gitlabpages.inria.fr/modern-c/) (Gustedt, free) | Alternative or second C book, more rigorous and modern (C17/C23). |
| *Effective C* (Seacord) | Optional; good on undefined behaviour and secure C. |
| [Compiler Explorer](https://godbolt.org/) | Paste C, see the assembly. Use `-O0` and `-O2` and compare. |

## Week by week

### Weeks 1–2: C for people who already program

- **Read:** Beej's C Guide, chapters on variables, pointers, arrays, strings, structs, memory allocation, multi-file projects and `make`. Skip what you know.
- **Do:** set up a `Makefile` template with the warning and sanitizer flags from [how to use this guide](../../start/how-to-use/). Read through a gdb session: `break`, `run`, `next`, `step`, `print`, `x`, `bt`, `info frame`.
- **Build:** clones of `wc`, `cat` (with `-n`) and `grep -F` (fixed strings, with `-i` and `-n`). Read from stdin or files. No sanitizer errors and no Valgrind leaks.

### Weeks 3–4: Representing data

- **Read:** CS:APP ch. 2. **Watch:** the lectures on bits, bytes and integers, and on floating point.
- **Do:** the practice problems in the chapter (answers are at the back of each chapter, so use them).
- **Build:** **Data Lab.** Bit manipulation using only a restricted set of operators. It's frustrating but it rewires your intuition.

### Weeks 5–7: The machine-level program

- **Read:** CS:APP ch. 3 (x86-64 assembly: control flow, procedures, arrays, structs, buffer overflows). **Watch:** the matching machine-level programming lectures.
- **Do:** write small C functions in Compiler Explorer and predict the assembly before you look. Loops, switch statements, recursion and struct access.
- **Build:** **Bomb Lab.** Defuse a binary using only gdb and disassembly. This is where gdb becomes second nature.
- *(stretch)* **Attack Lab.** Code injection and return-oriented programming. Optional, but excellent for understanding the stack.

### Week 8: Memory hierarchy and linking

- **Read:** CS:APP ch. 6, skimmed for the ideas: locality, caches, why row-major traversal is faster. Then ch. 7 properly: symbols, relocation, static vs. shared libraries, position-independent code, library interpositioning.
- **Do:** build the same small program as a static library and as a shared library. Inspect it with `nm`, `objdump -d`, `readelf -a` and `ldd`. Find the PLT and GOT.
- **Build:** an **`LD_PRELOAD` malloc tracer**. A shared library that wraps `malloc` and `free` (via `dlsym(RTLD_NEXT, ...)`) and logs every call. Run it against `ls`, `python3` and your `grep` clone.

### Weeks 9–10: Virtual memory

- **Read:** CS:APP ch. 9 (address spaces, page tables, TLBs, memory mapping, dynamic allocation). **Watch:** the virtual memory lectures.
- **Do:** look at `/proc/self/maps` from a C program. `mmap` a file and modify it. Watch page faults with `/usr/bin/time -v` or `perf stat -e page-faults`.

### Weeks 11–12: Your own allocator

- **Build:** **Malloc Lab.** Implement `malloc`, `free` and `realloc`. Go from an implicit free list to an explicit free list, and then *(stretch)* segregated lists. The self-study handout's driver reports utilisation and throughput. If the handout you get is missing the trace files, the test traces are widely mirrored on GitHub.
- This is the hardest project in the phase. Use both weeks, and a buffer week if needed.

### Week 13: Consolidate

- Review your log. Redo any checkpoint you can't answer.
- Write it up: a README for the allocator explaining your design and numbers. This is your first portfolio piece.

## Checkpoints

You should be able to answer each of these out loud without notes:

- [ ] What's the difference between `char *s = "hi";` and `char s[] = "hi";`? Where does each one live in memory?
- [ ] Why is signed overflow undefined behaviour in C, and what can the compiler do as a result?
- [ ] Walk through what happens on the stack when `f()` calls `g(a, b)` on x86-64: registers, the return address, callee-saved registers.
- [ ] What is a buffer overflow exploit, and what do stack canaries, NX and ASLR each defend against?
- [ ] What does the linker do with an undefined symbol? Static vs. dynamic linking, and roughly what the PLT and GOT are for.
- [ ] What is a page table? What's a TLB miss vs. a page fault?
- [ ] Why does iterating over a 2D array column-first run slower than row-first?
- [ ] How does a `malloc` implementation find free space, and what is fragmentation?

## Pico 2 tie-in

The [Pico 2 track](../../tracks/microcontrollers/) milestones 1–2 fit this phase well. Debugging a real chip over SWD with the same gdb you used for the Bomb Lab is very satisfying.
