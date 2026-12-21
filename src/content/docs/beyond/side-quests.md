---
title: Beyond month 18
description: Rust, Crafting Interpreters, distributed systems, databases and more, for after the main path or for buffer weeks.
sidebar:
  order: 1
---

These were cut from the main path to fit 6 hours a week, not because they matter less. Some are perfect for **buffer weeks** when you're ahead or need a change of scenery. Roughly in recommended order:

## 1. Crafting Interpreters

**[craftinginterpreters.com](https://craftinginterpreters.com/)** (free online) · ~80–100 h

The single best cure for being intimidated by programming languages. Part II builds a tree-walking interpreter **in Java** (which you know). Part III builds a bytecode VM with a garbage collector, closures and classes **in C** (which you'll know by then). Afterwards, scoping, closures, GC, dispatch and bytecode are things you've built yourself.

- [ ] jlox (Part II)
- [ ] clox (Part III)
- Alternative: *Writing An Interpreter In Go* (Thorsten Ball), if you'd rather practise Go.

## 2. Rust

~60–100 h to get comfortable. After C you'll understand *why* the borrow checker exists, which makes it much easier to accept.

| Resource | Use |
|---|---|
| [The Rust Programming Language](https://doc.rust-lang.org/book/) and [Rustlings](https://github.com/rust-lang/rustlings) | Basics. |
| [*Rust Atomics and Locks*](https://marabos.nl/atomics/) (Mara Bos, free online) | Concurrency from the hardware up. A good companion to OSTEP. |
| *Rust for Rustaceans* (Gjengset) | Intermediate to advanced. |

- [ ] Rewrite one earlier project in Rust: the shell, the DNS resolver or `minictr` are good choices.
- [ ] [Pico 2 milestone 6](../../tracks/microcontrollers/): Embassy.

## 3. Distributed systems (the systems-engineering bridge)

If you find you prefer *building* infrastructure software to operating it, this is the path.

- [ ] [Fly.io Gossip Glomers](https://fly.io/dist-sys/): a series of distributed-systems challenges in Go, run against Jepsen's Maelstrom. Fun and approachable.
- [ ] [MIT 6.5840 Distributed Systems](https://pdos.csail.mit.edu/6.824/): lectures plus the famous **Raft labs in Go**. Hard and very rewarding.
- [ ] *Designing Data-Intensive Applications* (Kleppmann), cover to cover.

## 4. Databases

- [ ] [CMU 15-445 Database Systems](https://15445.courses.cs.cmu.edu/): Andy Pavlo's lectures are excellent and free. The BusTub projects (buffer pool, B+tree index, query execution) are in C++, which is a gentle way to finally meet C++.

## 5. Deeper Linux

- [ ] [Linux From Scratch](https://www.linuxfromscratch.org/): the natural next step after Arch. Build a whole system from source in a VM. ~30–40 h.
- [ ] The remaining **MIT 6.1810 labs**: page tables, traps, copy-on-write, a network driver, locks, file system, mmap.
- [ ] **eBPF:** *Learning eBPF* (Liz Rice), then write a small libbpf program, e.g. per-process TCP retransmit counts.
- [ ] *Systems Performance*, 2nd ed. (Gregg), cover to cover.

## 6. Hardware from the bottom

- [ ] [Nand2Tetris](https://www.nand2tetris.org/) Part I: build a computer from NAND gates in a simulator. It completes the stack below CS:APP.
- [ ] Ben Eater's 6502 breadboard computer, if you want to build real hardware.

## 7. Broaden your language range

- Pick one language a year that's *unlike* what you know and do Advent of Code in it: OCaml or Haskell (types and functional programming), a Lisp (Racket or Clojure), Zig (C, rethought), Erlang or Elixir (the actor model, "let it crash").
