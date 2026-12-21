---
title: "Phase 5: Platform engineering"
description: "Azure, Terraform, CI/CD, Kubernetes (including the hard way), operators, observability, GitOps, the CKA."
sidebar:
  order: 5
---

**16 weeks · ~96 h · months 11–15**

**Spine:** none: platform work spans many tools. The ★ rows are the main resources: Terraform's tutorials, the Kubernetes docs and Kubernetes the Hard Way.

**Code:** Terraform for Azure, a Kubernetes cluster by hand, and a Kubernetes operator in Go.

Covers: cloud networking and identity (Azure), IaC (Terraform), CI/CD, Kubernetes architecture and operations, Kubernetes networking, controllers and operators, Helm and Kustomize, metrics, logs and traces, SLOs, GitOps, CKA preparation.

:::caution
Set an Azure budget alert before creating anything, and destroy lab resources after each session.
:::

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1 | [Microsoft Learn: AZ-104](https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/) | The learning-path modules on identity and governance, virtual networking, and compute. | 6 |
| 2–3 | ★ [Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials) | Get Started (Azure), then the modules and state tutorials. | 6 |
| 2–3 | *Terraform: Up & Running*, 3e (Brikman) | Ch. 2–5 (getting started, state, modules, tips and tricks) and ch. 9 (testing). | 6 |
| 4 | [Azure Pipelines YAML schema](https://learn.microsoft.com/en-us/azure/devops/pipelines/yaml-schema/) and the [Azure Pipelines docs](https://learn.microsoft.com/en-us/azure/devops/pipelines/) | Templates, environments and approvals, service connections with workload identity federation. | 6 |
| 5–6 | ★ [Kubernetes docs: Concepts](https://kubernetes.io/docs/concepts/) and [Tutorials](https://kubernetes.io/docs/tutorials/) | Overview, workloads, Services and networking, storage, configuration, security. | 6 |
| 5–6 | *Kubernetes: Up & Running*, 3e | Ch. 1–13 (through Pods, Service Discovery, Ingress, ReplicaSets, Deployments, DaemonSets, Jobs, ConfigMaps and Secrets). | 6 |
| 5–6 | [k3s docs](https://docs.k3s.io/) and [kind](https://kind.sigs.k8s.io/) | Quick-start, for a cluster on the Pi and server, and one on your laptop. | 1 |
| 7–8 | ★ **Project:** [Kubernetes the Hard Way](https://github.com/kelseyhightower/kubernetes-the-hard-way) | All of it, on four local Debian VMs. | 12 |
| 9 | Kubernetes docs | Services, kube-proxy, DNS for Services and Pods, Network Policies, cluster networking. | 3 |
| 9 | [Gateway API](https://gateway-api.sigs.k8s.io/), [Cilium docs](https://docs.cilium.io/), [ebpf.io](https://ebpf.io/what-is-ebpf/) | Introduction and concepts pages. | 3 |
| 10 | **Project:** [The Kubebuilder Book](https://book.kubebuilder.io/) | Quick start, then the CronJob tutorial. | 6 |
| 10 | [Helm docs](https://helm.sh/docs/), [Kustomize in the Kubernetes docs](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/) | Helm's Getting Started and Chart Template Guide; the Kustomize task page. | 2 |
| 11 | [Prometheus docs](https://prometheus.io/docs/) (Getting started / First steps), [OpenTelemetry Go: Getting started](https://opentelemetry.io/docs/languages/go/getting-started/) | Both tutorials. | 3 |
| 11–12 | [Google SRE books](https://sre.google/books/) | *Site Reliability Engineering* ch. 3–6 (risk, SLOs, toil, monitoring); *The Site Reliability Workbook* ch. 2 (implementing SLOs) and 5 (alerting on SLOs). | 5 |
| 12 | [kube-prometheus-stack chart](https://github.com/prometheus-community/helm-charts/tree/main/charts/kube-prometheus-stack), [Grafana Loki docs](https://grafana.com/docs/loki/latest/) | Install guides. | 3 |
| 13 | [Argo CD: Getting Started](https://argo-cd.readthedocs.io/en/stable/getting_started/) *or* [Flux: Get Started](https://fluxcd.io/flux/get-started/) | The tutorial. | 3 |
| 13 | [SOPS](https://github.com/getsops/sops) | README (age-based encryption). | 1 |
| 14–16 | [CKA](https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/) and the [CKA curriculum](https://github.com/cncf/curriculum) | Work through the curriculum topics; use both killer.sh simulator sessions (included with the exam). | 12 |
| 14–16 | *Platform Engineering* (Fournier & Nowland, O'Reilly) | All of it, alongside CKA preparation. | 6 |

## Projects

- [ ] Terraform Get Started (Azure)
- [ ] Kubernetes the Hard Way
- [ ] Kubebuilder CronJob tutorial
- [ ] Prometheus and OpenTelemetry getting-started tutorials
- [ ] Argo CD or Flux getting-started tutorial
- [ ] killer.sh simulator, sessions 1 and 2
- [ ] CKA exam

## Where the material is dated

See [Modern alternatives](../../reference/modern-alternatives/). For this phase: Ingress → Gateway API; Terraform → also OpenTofu; AZ-400 is retiring.

## Alternatives and companions

| Resource | Notes |
|---|---|
| [OpenTofu](https://opentofu.org/) | Open-source Terraform fork; the same tutorials apply. |
| *Prometheus: Up & Running*, 2e | If you want depth on PromQL and alerting. |
| *Learning eBPF* (Liz Rice) | eBPF in depth. See [Beyond](../../beyond/side-quests/). |
| [roadmap.sh/devops](https://roadmap.sh/devops) | A checklist for spotting gaps. |
