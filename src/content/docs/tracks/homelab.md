---
title: Homelab track
description: Your server and Pi 4 grow alongside each phase into a small, GitOps-managed platform.
sidebar:
  order: 1
---

The homelab is where the main path's theory becomes practice. It's **part of the 6 hours**: it uses the last "consolidate" week of each phase, plus a project session here and there. Every change goes through git; no hand-edited configs that you'd lose.

**Machines:** your existing server (x86-64), the Pi 4 (ARM64), and VMs on whichever one has the RAM. Having mixed architectures is useful: you'll hit multi-arch image problems that real platforms also have.

## Phase 0–1: Baseline

- [ ] Configs for the server and Pi are in a git repo.
- [ ] An Ansible playbook creates the baseline: users, SSH hardening, unattended upgrades, base packages.
- [ ] Cross-compile one of your C tools for ARM64 (`aarch64-linux-gnu-gcc`) and run it on the Pi. Compare `objdump -d` output for x86-64 and AArch64.

## Phase 2: Linux plumbing

- [ ] Every self-hosted service runs under a systemd unit you wrote, with hardening options (`ProtectSystem=strict`, `NoNewPrivileges=`, `PrivateTmp=` and so on). Check with `systemd-analyze security <unit>`.
- [ ] Timers replace cron jobs.
- [ ] Backups: automated, encrypted, and **restored once** to prove they work (restic or borg).
- [ ] **Rebuild the Pi from a blank SD card** using only your Ansible repo.

## Phase 3: Networking

- [ ] **WireGuard** between the server, the Pi and your laptop. Can you reach the homelab from outside without exposing services?
- [ ] **Your own DNS:** Unbound as a recursive resolver, with local zones for `*.lab` names.
- [ ] **Firewall:** an nftables default-deny policy on both machines, managed by Ansible.
- [ ] **Reverse proxy:** Caddy or nginx, with certificates from your own CA (Phase 3, week 7).
- [ ] *(stretch)* VLANs, if your router or switch supports them: put the IoT devices (and the Pico) on their own segment.

## Phase 4: Containers

- [ ] Rebuild services as small, non-root, multi-stage images, built in CI and pushed to a registry (GitHub Container Registry, or self-hosted).
- [ ] Multi-arch images (`docker buildx` for `linux/amd64` and `linux/arm64`) so they run on both machines.
- [ ] Docker Compose or Podman Quadlets, managed by your systemd knowledge, as an interim before Kubernetes.

## Phase 5: Platform

- [ ] **k3s** across the Pi and the server (or VMs).
- [ ] **Argo CD / Flux:** the cluster state lives in git.
- [ ] **kube-prometheus-stack** + Loki + Grafana; alerts to your phone.
- [ ] Your Go service and your operator running in the cluster.
- [ ] Secrets via SOPS or External Secrets.

## Phase 6: Capstone

See [Phase 6](../../phases/06-capstone-pivot/). The homelab *is* the capstone.
