---
title: "Phase 5: Platform engineering"
description: Azure, Terraform, pipelines, Kubernetes the Hard Way, operators, observability, GitOps, and the CKA.
sidebar:
  order: 5
---

**16 weeks · ~96 hours · months 11–15**

## Why this phase exists

This is the practical part: the tools that appear in platform and SRE job ads. Because of Phases 1–4, you'll learn them as **automation over primitives you already understand**, not as magic. The phase ends with the **CKA**, a hands-on exam that is the most recognised signal for platform roles.

## Primary resources

| Resource | Use |
|---|---|
| [Microsoft Learn: AZ-104 path](https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/) | Azure networking, identity and compute. Use the modules; the exam is optional. |
| [Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials) and *Terraform: Up & Running*, 3rd ed. (Brikman) | IaC. [OpenTofu](https://opentofu.org/) is the open-source fork, and the skills transfer directly. |
| [Azure Pipelines YAML schema](https://learn.microsoft.com/en-us/azure/devops/pipelines/yaml-schema/) | Your day-job CI/CD, learned properly. |
| [Kubernetes docs: Concepts](https://kubernetes.io/docs/concepts/) and *Kubernetes: Up & Running*, 3rd ed. | Kubernetes fundamentals. |
| [**Kubernetes the Hard Way**](https://github.com/kelseyhightower/kubernetes-the-hard-way) | Build a cluster by hand: certificates, etcd, control plane, kubelets, networking. |
| [k3s](https://docs.k3s.io/) and [kind](https://kind.sigs.k8s.io/) | Lightweight clusters: k3s for the Pi and server, kind for your laptop. |
| [The Kubebuilder Book](https://book.kubebuilder.io/) | Write a Kubernetes operator in Go. |
| [Prometheus docs](https://prometheus.io/docs/introduction/overview/), [OpenTelemetry docs](https://opentelemetry.io/docs/), *Prometheus: Up & Running*, 2nd ed. | Observability. |
| [Google SRE books](https://sre.google/books/) (free) | *Site Reliability Engineering* and *The Site Reliability Workbook*: selected chapters. |
| [Argo CD](https://argo-cd.readthedocs.io/) or [Flux](https://fluxcd.io/) | GitOps. |
| *Platform Engineering* (Fournier & Nowland, O'Reilly) | What the discipline is and how platform teams work. Good for interviews. |
| [CKA](https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/) | Includes two killer.sh exam simulator sessions. |

:::caution[Cloud costs]
Set an Azure **budget with alerts** before you create anything. Put every lab in its own resource group and `terraform destroy` at the end of each session. Small VMs or B-series and free tiers cover everything here. The Kubernetes work runs on your own hardware or VMs, not AKS.
:::

## Week by week

### Week 1: Azure for infrastructure people

- **Read / do:** AZ-104 Learn modules on **virtual networks** (VNets, subnets, NSGs, peering, private endpoints, Azure DNS), **identity** (Entra ID, RBAC, managed identities) and **compute** (VMs, VM scale sets, App Service at a glance).
- **Do:** map each Azure concept back to Phase 3. An NSG is a stateful firewall; a VNet is an overlay; a private endpoint is a NIC with a private IP plus DNS tricks.

### Weeks 2–3: Terraform

- **Read / do:** the HashiCorp "Get Started – Azure" tutorials, then *Terraform: Up & Running* chapters on state, modules, and testing and environments.
- **Build:** a Terraform repo that provisions a VNet, subnets, an NSG, a Key Vault and a small VM with cloud-init that runs your Go service from Phase 4. Use **remote state** in an Azure Storage account, and a reusable **module** for the network.
- **Note:** your workplace might prefer **Bicep**. Learn enough to read it. The concepts (declarative, plan/what-if, idempotence) are the same.

### Week 4: Pipelines

- **Build:** an Azure DevOps (or GitHub Actions) pipeline for the service and infra repos:
  - On PR: tests, lint, `terraform plan` posted as a comment or artifact, image build.
  - On merge: push the image to a registry, `terraform apply` with a manual approval gate.
  - Authenticate with **workload identity federation (OIDC)**, not stored secrets. Use YAML **templates** to share steps.
- This maps directly onto the [work track](../../tracks/work/).

### Weeks 5–6: Kubernetes fundamentals

- **Read:** Kubernetes docs *Concepts* (overview, workloads, Services and networking, storage, configuration, security) and *Kubernetes: Up & Running*.
- **Do:** run **k3s** on the Pi 4, plus your server or a VM as a second node. Deploy your Go service with a Deployment, Service, Ingress, ConfigMap, Secret, resource requests and limits, readiness and liveness probes, and a PodDisruptionBudget. Roll out a bad version and roll it back.
- **Do:** practise breaking things and fixing them: `CrashLoopBackOff`, `ImagePullBackOff`, Pending pods (resources, taints), a Service with no endpoints. Use `kubectl describe`, `kubectl logs --previous`, `kubectl get events`.

### Weeks 7–8: Kubernetes the Hard Way

- **Build:** complete **Kubernetes the Hard Way** on local VMs (it targets a few small Debian machines; libvirt or QEMU from Phase 0 is enough).
- As you go, write in your log what each component does and which Phase 2–4 concept it relies on. The kubelet runs containers via CRI → containerd → runc (Phase 4). Pod networking is veth plus routes (Phase 3). Certificates are your Phase 3 PKI.

### Week 9: Kubernetes networking in depth

- **Read:** Services and kube-proxy (iptables, IPVS and nftables modes), CoreDNS, NetworkPolicy, Ingress vs. the [Gateway API](https://gateway-api.sigs.k8s.io/), CNI plugins. Read the [Cilium](https://cilium.io/) docs and [ebpf.io](https://ebpf.io/) on eBPF-based dataplanes.
- **Do:** on a node, find the netfilter rules kube-proxy wrote for one Service (`nft list ruleset` or `iptables-save | grep <svc>`) and follow a packet to a pod. Write a NetworkPolicy and prove it with `curl` from a debug pod.

### Week 10: Extending Kubernetes

- **Read / build:** the Kubebuilder book's tutorial, then a **small operator of your own**, e.g. a `StaticSite` custom resource that creates a Deployment, Service and Ingress from a git URL. You'll understand controllers and reconciliation loops, the heart of Kubernetes.
- **Do:** package your service with **Helm** and with **Kustomize**. Know when you'd pick each.

### Weeks 11–12: Observability and SLOs

- **Read:** SRE book ch. 4 (SLOs) and ch. 6 (monitoring distributed systems). The SRE Workbook chapter on alerting on SLOs (burn rates).
- **Build:** install kube-prometheus-stack (Prometheus, Alertmanager, Grafana) on the homelab cluster, and Loki for logs. Instrument the Go service with **OpenTelemetry** traces. Define an availability and latency **SLO**, with multi-window burn-rate alerts that send to your phone (ntfy, Telegram or email).
- **Do:** break the service on purpose and check that the alert fires, the dashboard shows it, and the trace explains it.

### Week 13: GitOps and secrets

- **Build:** run **Argo CD** (or Flux) on the homelab cluster, with everything deployed from a git repo. Manage secrets with [SOPS](https://github.com/getsops/sops) + age, or External Secrets + Azure Key Vault.
- From now on, never use `kubectl apply` by hand on the homelab cluster.

### Weeks 14–16: CKA

- **Do:** work through the [CKA curriculum](https://github.com/cncf/curriculum) topics against your cluster and a kind cluster. Get very fast with `kubectl` (imperative commands, `--dry-run=client -o yaml`, `kubectl explain`) and with etcd backup and restore, cluster upgrades with kubeadm, and troubleshooting.
- **Do:** both killer.sh simulator sessions. The first one shows you where you are; do the second a few days before the exam.
- **Take the exam.**
- **Read alongside:** *Platform Engineering* (Fournier & Nowland), and the SRE book chapters on eliminating toil, postmortem culture and being on call.

## Checkpoints

- [ ] Trace `kubectl apply -f deploy.yaml` all the way to a running process: API server, etcd, controllers, scheduler, kubelet, CRI, runc, namespaces.
- [ ] How does a request to a ClusterIP Service reach a pod on another node?
- [ ] A pod is Pending, or a pod can't reach a Service. Walk through how you'd debug each one.
- [ ] What is a reconciliation loop, and why is Kubernetes built on them?
- [ ] Terraform state: what it is, why remote state needs locking, what drift is.
- [ ] Define an SLO and an error budget for a real service. Why alert on burn rate rather than on errors > N?
- [ ] What does a platform team provide, and how is it different from a classic ops team?
