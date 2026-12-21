---
title: Microcontrollers (Pico 2)
description: A hobby track on the Raspberry Pi Pico 2 W, with milestones timed to reuse what the main path just taught you.
sidebar:
  order: 3
---

**Hobby time. Not part of the 6 hours.** Do it when you feel like it, and skip ahead or fall behind freely. The milestones are ordered so that each one **reuses what the main path just taught you**. A microcontroller is the clearest place to see what an OS normally hides: no virtual memory, no processes, no drivers except the ones you write.

## Why the Pico 2 W specifically

- The **RP2350** has two **Arm Cortex-M33** cores *and* two **RISC-V (Hazard3)** cores. You choose which pair to boot. You can compile the same program for both and compare the disassembly.
- The **W** variant adds Wi-Fi (CYW43439), which ties the board into the networking phase. It costs a little more than the plain Pico 2 and is worth it. Get the **WH** version if you don't want to solder headers.
- **PIO**: programmable I/O state machines, unusual and fun.
- Excellent official documentation: the datasheet is long but very readable.

See the [hardware list](../../reference/hardware/) for the rest of the kit (Debug Probe, logic analyser, sensors).

## Resources

| Resource | Use |
|---|---|
| [Raspberry Pi microcontroller docs](https://www.raspberrypi.com/documentation/microcontrollers/) | Start here: getting started, Pico 2 W pinout, Debug Probe. |
| [Pico C SDK docs](https://www.raspberrypi.com/documentation/pico-sdk/) | API reference. |
| [pico-examples](https://github.com/raspberrypi/pico-examples) | Official examples for every peripheral. |
| [RP2350 datasheet](https://datasheets.raspberrypi.com/rp2350/rp2350-datasheet.pdf) | The real reference: register maps, boot process, PIO. |
| *Making Embedded Systems*, 2nd ed. (Elecia White) | The best general book on embedded software design. |
| Ben Eater's 6502 computer series ([YouTube](https://www.youtube.com/@BenEater)) | How a CPU, a bus and memory-mapped I/O work, on a breadboard. Great to watch even if you never build it. |
| [The Embedded Rust Book](https://docs.rust-embedded.org/book/) and [Embassy](https://embassy.dev/) | For later (milestone 6). |

## Milestones

### Milestone 1: Hello, hardware (alongside Phase 1, from about week 4)

- [ ] Set up the SDK (the official VS Code extension, or CMake from the command line so you understand it). Blink the LED. On the **W**, the LED is wired through the Wi-Fi chip, so even blinking it teaches you something.
- [ ] `printf` over USB serial and over UART (through the Debug Probe).
- [ ] GPIO input: a button with debouncing. PWM: fade an LED.
- [ ] **Debug over SWD** with the Debug Probe, OpenOCD and `gdb`: breakpoints, stepping, `x/` memory inspection on a real chip. Same gdb as the Bomb Lab.

### Milestone 2: Read the datasheet, write the driver (end of Phase 1)

- [ ] Wire up an I²C sensor (BME280) and an SSD1306 OLED.
- [ ] **Write your own driver** for the sensor from its datasheet: register reads and writes, the compensation formulas. Use the SDK's I²C functions, but not a sensor library.
- [ ] Watch the I²C bus with the logic analyser in PulseView, and decode the protocol. Seeing your bytes on a wire is a revelation.

### Milestone 3: Interrupts, cores and bare metal (alongside Phase 2)

- [ ] Hardware timers and GPIO **interrupts**. Compare them with Unix signals: what can you safely do inside a handler, and why?
- [ ] **Both cores:** run work on core 1 and pass data through the inter-core FIFO, then with a spinlock-protected buffer. This is the Phase 2 concurrency material with no OS to help.
- [ ] **DMA:** move data without the CPU.
- [ ] **Bare-metal blink without the SDK:** your own linker script, vector table and startup code (copy `.data`, zero `.bss`, call `main`), poking GPIO registers directly. This reuses CS:APP ch. 7 (linking) directly. Use the SDK's boot files and the datasheet's boot chapter as references.
- [ ] Build the same C program for the **Arm and RISC-V** cores and compare the disassembly.

### Milestone 4: On the network (alongside Phase 3)

- [ ] Pico 2 W on Wi-Fi with the SDK's lwIP integration. A TCP server and an HTTP endpoint serving sensor readings.
- [ ] **MQTT** to a Mosquitto broker on the Pi 4. Readings flow Pico → Pi → (later) Prometheus and Grafana.
- [ ] Capture the Pico's traffic on the Pi with `tcpdump` and recognise the handshake, DNS and so on.
- [ ] Put it on the IoT VLAN, if you built one in the homelab.

### Milestone 5: PIO and an RTOS (Phase 4 onward)

- [ ] Write a **PIO program**: drive WS2812 (NeoPixel) LEDs, then invent your own tiny protocol.
- [ ] **FreeRTOS** on the Pico: tasks, queues, priorities. Compare an RTOS scheduler with the Linux scheduler from OSTEP: what's different, and why?

### Milestone 6: Embedded Rust (beyond month 18)

- [ ] Redo milestones 1–4 with **Embassy** (async Rust on embedded). It's a lovely way to learn Rust. See [Beyond month 18](../../beyond/side-quests/).

## Project ideas

- A room sensor network (temperature, CO₂, humidity) feeding your homelab Grafana. Then alert on it with your Phase 5 SLO alerting.
- A USB device: the Pico enumerating as a keyboard or MIDI controller (TinyUSB).
- A tiny logic analyser or signal generator built on PIO.
