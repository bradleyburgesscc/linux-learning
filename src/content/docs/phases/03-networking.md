---
title: "Phase 3: Networking"
description: "Kurose & Ross plus its lectures, read top-down, with mostly-C projects: a web server, an event-loop server, container networking by hand, and a TCP/IP stack."
sidebar:
  order: 3
---

**12 weeks · ~72 h · months 6–9**

**Spine:** ***Computer Networking: A Top-Down Approach*** (Kurose & Ross), with the authors' [lecture videos](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm). Read in the book's order: application → transport → network → link → security.

**Code:** a DNS resolver, a web server, an event-loop server, container networking built by hand, and a userspace TCP/IP stack in C.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1–2 | ★ **Kurose & Ross** ch. 1–2 and lectures | Overview; the application layer: HTTP, DNS, CDNs. | 8 |
| 1–2 | **Project:** [Implement DNS in a weekend](https://implement-dns.wizardzines.com/) | The guide uses Python. Write it in C instead if you want more practice. | 5 |
| 3 | **CS:APP** ch. 11 and lectures; [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) | The sockets API. Use Beej as the reference. | 4 |
| 3 | **Project:** the **TINY web server** (CS:APP 11.6) | Build it from the book and get it serving pages. | 4 |
| 4–5 | ★ **Kurose & Ross** ch. 3 and lectures | Transport: UDP, TCP, flow and congestion control. | 6 |
| 4–6 | **Project:** [Build Your Own Redis](https://build-your-own.org/redis/) | Non-blocking sockets and an event loop: how modern servers handle many connections. The code is C-style C++. It uses `poll` for brevity and explains why `epoll` is preferred in real projects; porting the loop to `epoll` is a natural extension. | 12 |
| 6–7 | ★ **Kurose & Ross** ch. 4–5 and lectures | The network layer: IP, addressing, NAT, DHCP, routing, BGP. | 7 |
| 7 | **Project:** [iximiuz: How container networking works](https://iximiuz.com/en/posts/container-networking-is-simple/) | Build Docker-style networking by hand with network namespaces, veth pairs, a bridge and NAT. Keep the [nftables wiki](https://wiki.nftables.org/) open. | 5 |
| 8 | ★ **Kurose & Ross** ch. 6 and lectures | The link layer: Ethernet, ARP, switches. Ben Eater's "Networking tutorial" series ([eater.net](https://eater.net/)) covers the physical layer. | 4 |
| 8–10 | **Project:** [Let's code a TCP/IP stack](https://www.saminiir.com/lets-code-tcp-ip-stack-1-ethernet-arp/) | In C over a TAP device: Ethernet and ARP, then IPv4 and ICMP (answer `ping`); TCP is a stretch goal. | 10 |
| 11 | ★ **Kurose & Ross** ch. 8; [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) | Security and TLS. | 4 |
| 11 | [HTTP/3 explained](https://http3-explained.haxx.se/) (Daniel Stenberg) | QUIC and HTTP/3: what's replacing HTTP over TCP. | 2 |
| 12 | Buffer / review | — | — |

Use **Wireshark** or `tcpdump` throughout to watch your own projects' traffic.

## Projects

- [ ] DNS resolver
- [ ] TINY web server
- [ ] Build Your Own Redis
- [ ] Container networking by hand
- [ ] TCP/IP stack, at least through ICMP

## Where the material is dated

See [Modern alternatives](../../reference/modern-alternatives/). For this phase: `select`/`poll` → `epoll` and `io_uring`; iptables → nftables; HTTP/1.x → HTTP/2 and HTTP/3 (QUIC); IPv4 → IPv6 dual stack.

## Alternatives and companions

| Resource | Notes |
|---|---|
| CS:APP **Proxy Lab** *(optional)* | A concurrent, caching HTTP proxy: the natural next step after TINY. |
| [*Computer Networks: A Systems Approach*](https://book.systemsapproach.org/) (free) | A free alternative spine. |
| [*High Performance Browser Networking*](https://hpbn.co/) (free) | Latency, TCP and TLS performance. Some parts predate HTTP/3. |
| *TCP/IP Illustrated, Vol. 1*, 2e | Reference. |
| [OSTEP projects: concurrency-webserver](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/concurrency-webserver) | A multi-threaded web server with a spec. |
