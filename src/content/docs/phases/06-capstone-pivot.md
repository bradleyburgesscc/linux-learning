---
title: "Phase 6: Capstone and the pivot"
description: Pull it all together into a small platform, write it up, and prepare for platform/SRE interviews.
sidebar:
  order: 6
---

**6 weeks · ~36 hours · months 15–18**

## The capstone: a platform in miniature

Your homelab is already most of the way there. Turn it into something you can **show, explain and defend**:

- [ ] **Provisioned from code.** Terraform (or Ansible plus cloud-init) creates or configures every machine, including the Pi. Rebuild one node from scratch to prove it.
- [ ] **GitOps-managed k3s cluster.** Argo CD or Flux syncs everything from git.
- [ ] **A "golden path".** One template repo (your Go service skeleton) and a pipeline. A new service goes from `git init` to deployed, with metrics, dashboards and alerts, in under 15 minutes. That one-liner is what platform engineering is.
- [ ] **Your operator** (Phase 5) managing a real resource.
- [ ] **Observability:** metrics, logs, traces, SLOs and alerts that reach your phone.
- [ ] **Network:** WireGuard access, internal DNS, internal CA, a default-deny NetworkPolicy.
- [ ] **A game day.** Break something deliberately (kill a node, fill a disk, expire a certificate, misconfigure DNS). Watch your alerting, fix it, and **write a blameless postmortem**.
- [ ] **Architecture doc:** one page with a diagram, the decisions you made and the alternatives you rejected.

## Write-ups

Turn your learning log into **4–6 public posts**. They're the strongest signal a career-changer can give, because they show depth and communication. Suggested topics, all based on things you built:

- [ ] "What I learned writing a malloc"
- [ ] "Building container networking with nothing but `ip` and `nft`"
- [ ] "A container runtime in 300 lines of Go, mapped to the kernel"
- [ ] "Following a packet into a Kubernetes pod"
- [ ] The game day postmortem
- [ ] "From .NET developer to platform engineer: 18 months of learning"

## Interview preparation

| Area | Practice with |
|---|---|
| **Linux troubleshooting** | [SadServers](https://sadservers.com/): realistic broken servers in a browser. Do 20+. |
| **"What happens when…"** | URL → page; `kubectl apply` → running process; `ls \| wc -l` → output. Say them out loud. |
| **Networking** | The Phase 3 checkpoints. Subnetting, TCP, DNS, TLS, NAT and load balancing at L4 vs. L7. |
| **Kubernetes** | The Phase 5 checkpoints, plus scenario-based debugging. |
| **System design (infra flavour)** | Design a CI/CD system, a metrics pipeline, a multi-region deployment. *Designing Data-Intensive Applications* (Kleppmann) chapters on replication and partitioning. |
| **Coding** | Go or Python, practical rather than LeetCode-hard: parse logs, write a small HTTP service, a concurrent worker. You already have LeetCode practice from Java. |
| **Behavioural** | Stories from the [work track](../../tracks/work/): what you owned, an incident you handled, an improvement you drove. |

## Positioning

- **Your story:** "A developer who went down the stack on purpose." Developers who understand infrastructure are exactly who platform teams want, because the platform's users are developers.
- **Your CV:** lead with the work-track achievements (real production impact), then the CKA, then 3–4 linked projects (`minictr`, the TCP/IP stack, the operator, the capstone).
- **Optional extra certs:** AZ-104 if you're targeting Azure shops, Terraform Associate if job ads ask for it. Don't collect certs for their own sake. The CKA plus real projects beats a stack of multiple-choice certificates.
- **Where to look:** internal moves first (ask!). Then companies whose platform teams serve product developers, and roles titled *Platform Engineer*, *DevOps Engineer*, *SRE* or *Infrastructure Engineer*. Junior SRE roles at bigger companies value exactly your mix.

## Pivot-ready checklist

- [ ] CKA passed
- [ ] Capstone running, with an architecture doc and a postmortem
- [ ] 4+ public write-ups
- [ ] 3+ work-track items on your CV with concrete outcomes
- [ ] All Phase 2, 3 and 5 checkpoints answerable out loud
- [ ] 20+ SadServers scenarios done
