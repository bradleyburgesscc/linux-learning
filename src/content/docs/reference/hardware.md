---
title: Hardware shopping list
description: What to buy for the Pico track and the homelab, roughly in priority order.
sidebar:
  order: 2
---

Prices vary by country and supplier, so none are listed here. Most of this is cheap, and the essentials together cost about as much as one technical book. Buy from an official Raspberry Pi reseller for the Pi parts.

## Essential (Pico track milestones 1–2)

- [ ] **Raspberry Pi Pico 2 W**, or **Pico 2 WH** (headers pre-soldered). Buy two: one will eventually die, and one can stay wired into a long-running project.
- [ ] **Raspberry Pi Debug Probe.** SWD debugging plus a UART bridge in one. It makes gdb on hardware painless. (A spare Pico can be flashed as a probe instead, but the official one is cheap and less fiddly.)
- [ ] **Breadboard** (full size) + **jumper wire kit** (male–male, male–female).
- [ ] **Starter component kit:** LEDs, resistors, push buttons, a potentiometer.
- [ ] **USB cables** that actually carry data. Many cheap ones only carry power.

## Very useful (milestones 2–5)

- [ ] **USB logic analyser**, the cheap 8-channel 24 MHz kind supported by [sigrok/PulseView](https://sigrok.org/wiki/PulseView). Seeing I²C, SPI and UART on the wire is how protocols click.
- [ ] **BME280** breakout (temperature, humidity, pressure, over I²C).
- [ ] **SSD1306** 128×64 OLED (I²C).
- [ ] **WS2812B** LED strip or ring (for the PIO milestone).
- [ ] **Multimeter.** Any basic one.

## Nice to have

- [ ] A **soldering iron** (a temperature-controlled one, like the Pinecil or similar) and solder. Many sensor breakouts arrive without headers.
- [ ] A CO₂ sensor (e.g. SCD40/SCD41) for a genuinely useful room-monitoring project.
- [ ] A **second Pi** (any Pi 4 or 5) or a mini PC, for a three-node k3s cluster in Phase 5. Optional: VMs on your server work fine.
- [ ] A **managed switch** with VLAN support, for the homelab network segmentation stretch goal.

## Homelab

You already have what you need: the server and the Pi 4. Make sure the Pi 4 has a decent power supply and **boots from an SSD over USB** rather than an SD card if you'll run k3s on it. etcd/SQLite on SD cards is a known source of pain.
