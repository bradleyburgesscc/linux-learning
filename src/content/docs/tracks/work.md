---
title: Work track (Azure and Azure DevOps)
description: A sequence of increasingly infra-flavoured asks at your day job, so you have real experience to point to.
sidebar:
  order: 2
---

Real-world experience is the strongest part of a pivot CV, and you can build it **without full ownership** of anything. Ask for these one at a time, roughly in this order. Each one is small, useful to the company, and a CV line for you.

:::tip[How to ask]
Frame it as helping the team, not as your career plan: "I've been learning infrastructure in my own time. Could I take the pipeline and infra tickets for a while?" In a 15-person company, someone who *wants* the CI/CD and ops work is usually welcome.
:::

## The ladder

- [ ] **1. Understand what exists** (Phase 1–2 timeframe). Read every Azure DevOps pipeline and every Azure resource your product uses. Draw the architecture: networking, identity, data stores. Ask questions. *Output:* an up-to-date architecture diagram on the team wiki. Teams almost never have one.
- [ ] **2. Pipeline maintenance** (Phase 2). Take pipeline-related tickets. Improve build times with caching, parallel jobs and YAML templates. *Output:* "Cut CI time from X to Y minutes."
- [ ] **3. Observability** (Phase 3). Application Insights, OpenTelemetry for .NET, dashboards and alerts for one service. Write runbooks for its common failures. *Output:* "Introduced alerting and runbooks; reduced time to detect issues."
- [ ] **4. Containerise something** (Phase 4). A dev environment (Dev Containers or Docker Compose for local dependencies), or containerise one .NET service with a properly built image. *Output:* "Onboarding time cut from days to hours."
- [ ] **5. Infrastructure as Code** (Phase 5). Bring one non-critical environment, or one resource group, under Bicep or Terraform, deployed by a pipeline with approvals. *Output:* "Introduced IaC for …"
- [ ] **6. Security and identity hygiene** (Phase 5). Replace stored service-connection secrets with workload identity federation. Use managed identities instead of connection strings. Key Vault for whatever's left. *Output:* "Eliminated long-lived credentials from CI/CD."
- [ ] **7. Incidents** (any time). Volunteer for the next production incident. Write the postmortem. *Output:* interview stories.

Write down **before and after numbers** for everything (build minutes, deploy frequency, alert lead time). Numbers make CV lines believable.

## Azure learning that pays off at work

The [Phase 5](../../phases/05-platform/) Azure and pipeline weeks are designed to transfer directly. If work gives you a sandbox subscription, use it for the Terraform labs instead of your own.
