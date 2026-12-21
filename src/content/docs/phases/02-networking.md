---
title: "Phase 2: Networking"
description: "One spine, Kurose & Ross plus its lectures, read top-down, with C projects: an event-loop server, container networking by hand, and a TCP/IP stack."
sidebar:
  order: 2
---

**12 weeks · ~72 h · months 6–9**

**Spine:** ***Computer Networking: A Top-Down Approach*** (Kurose & Ross) with the authors' [lecture videos](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm). Read in the book's order: application → transport → network → link → security.

**Code:** a DNS resolver, an event-loop server, container networking built by hand, and a userspace TCP/IP stack in C.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1–2 | ★ **Kurose & Ross** ch. 1–2 and lectures | Overview; the application layer: HTTP, DNS, CDNs. | 8 |
| 1–2 | **Project:** [Implement DNS in a weekend](https://implement-dns.wizardzines.com/) | The guide uses Python. Write it in C (or later in Go) if you want more practice. | 5 |
| 3–4 | ★ **Kurose & Ross** ch. 3 and lectures | Transport: UDP, TCP, flow and congestion control. | 6 |
| 3–5 | **Project:** [Build Your Own Redis](https://build-your-own.org/redis/) | A server with non-blocking sockets and an event loop, plus the data structures behind it. The code is C-style C++. | 15 |
| 5–6 | ★ **Kurose & Ross** ch. 4–5 and lectures | The network layer: IP, addressing, NAT, DHCP, routing, BGP. | 7 |
| 6–7 | **Project:** [iximiuz: How container networking works](https://iximiuz.com/en/posts/container-networking-is-simple/) | Build Docker-style networking by hand with network namespaces, veth pairs, a bridge and NAT. Keep the [nftables wiki](https://wiki.nftables.org/) open. | 6 |
| 7 | ★ **Kurose & Ross** ch. 6 and lectures | The link layer: Ethernet, ARP, switches. Ben Eater's "Networking tutorial" series ([eater.net](https://eater.net/)) covers the physical layer. | 5 |
| 8–10 | **Project:** [Let's code a TCP/IP stack](https://www.saminiir.com/lets-code-tcp-ip-stack-1-ethernet-arp/) | In C over a TAP device: Ethernet and ARP, then IPv4 and ICMP (answer `ping`); TCP is a stretch goal. | 12 |
| 11 | ★ **Kurose & Ross** ch. 8 | Security, TLS. Then [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/). | 5 |
| 11 | [HTTP/3 explained](https://http3-explained.haxx.se/) (Daniel Stenberg) | QUIC and HTTP/3: what replaced the HTTP and TCP pairing described in older material. | 2 |
| 12 | Buffer | — | — |

Use **Wireshark** or `tcpdump` throughout to watch your own projects' traffic.

## Projects

- [ ] DNS resolver
- [ ] Build Your Own Redis
- [ ] Container networking by hand
- [ ] TCP/IP stack, at least through ICMP

## Where things have moved on

See [Modern alternatives](../../reference/modern-alternatives/): **`epoll`/`io_uring`** for servers, **nftables** replacing iptables, **HTTP/2 and HTTP/3 (QUIC)**, **IPv6**.

## Alternatives and companions

| Resource | Notes |
|---|---|
| [*Computer Networks: A Systems Approach*](https://book.systemsapproach.org/) (free) | A free alternative spine. |
| [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) | Sockets reference. |
| [*High Performance Browser Networking*](https://hpbn.co/) (free) | Latency, TCP and TLS performance. Some parts predate HTTP/3. |
| *TCP/IP Illustrated, Vol. 1*, 2e | Reference. |
| CS:APP's TINY and Proxy Lab | Your Phase 1 servers. Rebuilding one around `epoll` is a natural extension. |
