---
title: Microcontrollers (Pico 2)
description: Resources for the Raspberry Pi Pico 2 W (RP2350), in a suggested order. Hobby time, outside the 6 hours.
sidebar:
  order: 3
---

Hobby time, not part of the 6 hours. Topics are listed in a suggested order; the last column shows which main-path phase covers related concepts.

## Core references

| Resource | Use |
|---|---|
| [Raspberry Pi microcontroller documentation](https://www.raspberrypi.com/documentation/microcontrollers/) | Getting started, pinouts, the Pico 2 W, the Debug Probe. |
| [Pico C SDK: getting started](https://www.raspberrypi.com/documentation/microcontrollers/c_sdk.html) and [API docs](https://www.raspberrypi.com/documentation/pico-sdk/) | Toolchain setup and reference. |
| [pico-examples](https://github.com/raspberrypi/pico-examples) | Official examples for each peripheral. Build with `PICO_BOARD=pico2_w`. |
| [RP2350 datasheet](https://datasheets.raspberrypi.com/rp2350/rp2350-datasheet.pdf) | Register-level reference: GPIO, timers, DMA, PIO, the boot process, Arm and RISC-V cores. |
| *Making Embedded Systems*, 2e (Elecia White) | General embedded software design. |

## Suggested order

| Topic | Resource | Related phase |
|---|---|---|
| Toolchain, blink, serial output | SDK getting-started guide; pico-examples `blink` (the Pico 2 W LED is on the wireless chip, so use the `pico_w` blink example) and `hello_world` | 1 |
| SWD debugging with gdb | [Debug Probe documentation](https://www.raspberrypi.com/documentation/microcontrollers/debug-probe.html) | 1 |
| GPIO, PWM, ADC, I²C, SPI, UART | pico-examples, by peripheral; the RP2350 datasheet's peripheral chapters | 1 |
| How buses and memory-mapped I/O work | Ben Eater's 6502 computer series ([eater.net](https://eater.net/), YouTube) | 1 |
| Seeing protocols on the wire | [PulseView](https://sigrok.org/wiki/PulseView) (with a logic analyser) | 1 |
| Startup code, linker scripts, the vector table | [From Zero to main()](https://interrupt.memfault.com/blog/zero-to-main-1) (Memfault Interrupt blog series) | 1 (CS:APP ch. 7) |
| Interrupts, timers, multicore, DMA | pico-examples (`gpio`, `timer`, `multicore`, `dma` directories); the datasheet | 2 |
| RISC-V on the RP2350 | pico-examples README (`PICO_PLATFORM=rp2350-riscv`) | 2 |
| Wi-Fi, lwIP, MQTT | pico-examples `pico_w` directory | 3 |
| PIO | pico-examples `pio` directory; the datasheet's PIO chapter | 4 |
| An RTOS | [FreeRTOS documentation](https://www.freertos.org/) | 4 |
| Embedded Rust | [The Embedded Rust Book](https://docs.rust-embedded.org/book/), [Embassy](https://embassy.dev/) (supports the RP2350) | Beyond |

See the [hardware list](../../reference/hardware/).
