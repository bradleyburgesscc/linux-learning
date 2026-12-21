---
title: Hardware list
description: Hardware for the Pico track and the homelab.
sidebar:
  order: 2
---

## Pico track: essential

- [ ] **Raspberry Pi Pico 2 W** (or "Pico 2 W with headers", to skip soldering). Wi-Fi is needed for the networking topics.
- [ ] **Raspberry Pi Debug Probe**: SWD plus UART. See its [documentation](https://www.raspberrypi.com/documentation/microcontrollers/debug-probe.html).
- [ ] Breadboard, jumper wires, LEDs, resistors, push buttons.
- [ ] USB cables that carry data, not just power.

## Pico track: useful

- [ ] USB logic analyser (8-channel, 24 MHz, compatible with [sigrok/PulseView](https://sigrok.org/wiki/PulseView)).
- [ ] I²C sensor breakout (e.g. BME280) and an SSD1306 OLED.
- [ ] WS2812B LEDs (for PIO).
- [ ] Multimeter; soldering iron.

## Homelab

- Existing server and Pi 4. For k3s on the Pi, the [k3s requirements](https://docs.k3s.io/installation/requirements) are worth reading (SSD vs. SD card).
- *Optional:* a second small machine, or VMs, for a multi-node cluster in Phase 5.
