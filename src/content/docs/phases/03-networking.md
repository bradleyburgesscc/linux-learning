---
title: "Phase 3: Networking"
description: "Protocols, sockets programming, Linux network namespaces and netfilter, and a userspace TCP/IP stack."
sidebar:
  order: 3
---

**12 weeks · ~72 h · months 6–9**

Covers: the link, network, transport and application layers; sockets and `epoll`; DNS; TLS; Linux virtual networking (netns, veth, bridges, netfilter and nftables); a TCP/IP implementation.

| Weeks | Resource | Use | ~h |
|---|---|---|---|
| 1 | ★ ***Computer Networking: A Top-Down Approach*** (Kurose & Ross) and its [lecture videos](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm) | Ch. 1 (overview), ch. 6 (link layer: Ethernet, ARP, switches). | 4 |
| 1 | Ben Eater's "Networking tutorial" series ([eater.net](https://eater.net/), YouTube) | The physical layer. | 1 |
| 1 | Kurose & Ross [Wireshark labs](https://gaia.cs.umass.edu/kurose_ross/wireshark.php) | Getting Started; Ethernet and ARP. In later weeks, do whichever labs on that page match the week's topic. | 2 |
| 2 | Kurose & Ross | Ch. 4–5 (network layer: IP, addressing, NAT, DHCP, ICMP, routing, BGP). | 4 |
| 2 | Wireshark labs | IP; ICMP; DHCP; NAT. | 2 |
| 3 | Kurose & Ross | Ch. 3 (transport: UDP, TCP, congestion control). | 4 |
| 3 | Wireshark labs | TCP; UDP. | 2 |
| 4–5 | ★ [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) | All of it, running the examples. | 5 |
| 4–5 | **CS:APP** ch. 11 | Network programming, including the TINY web server. | 3 |
| 4–5 | **TLPI** | Ch. 56–61 (sockets), 63 (alternative I/O models: `select`, `poll`, `epoll`) as reference. | 1 |
| 4–5 | [OSTEP projects: concurrency-webserver](https://github.com/remzi-arpacidusseau/ostep-projects/tree/master/concurrency-webserver) | A multi-threaded web server. | 6 |
| 6 | Kurose & Ross | Ch. 2 (application layer: HTTP, DNS, CDNs). | 3 |
| 6 | [Implement DNS in a weekend](https://implement-dns.wizardzines.com/) (Julia Evans) | The whole guide. | 4 |
| 6 | Wireshark labs | DNS; HTTP. | 1 |
| 7 | [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) | End to end. | 2 |
| 7 | [*High Performance Browser Networking*](https://hpbn.co/) | The TCP, TLS and HTTP/2 chapters. | 3 |
| 7 | Wireshark labs | TLS. | 1 |
| 8–9 | [iximiuz: How container networking works](https://iximiuz.com/en/posts/container-networking-is-simple/) | Follow along by hand. | 4 |
| 8–9 | [nftables wiki](https://wiki.nftables.org/) | Quick reference, netfilter hooks, NAT. | 3 |
| 8–9 | Man pages | `ip-netns(8)`, `veth(4)`, `ip-route(8)`. | 1 |
| 10–11 | [Let's code a TCP/IP stack](https://www.saminiir.com/lets-code-tcp-ip-stack-1-ethernet-arp/) | At least parts 1 (Ethernet and ARP) and 2 (IPv4 and ICMP). The TCP parts are optional. | 10 |
| 12 | [Cloudflare Learning Center](https://www.cloudflare.com/learning/) | BGP, anycast, CDN, DDoS articles. | 2 |
| 12 | Buffer / review | — | — |

## Projects

- [ ] Wireshark labs (as listed)
- [ ] OSTEP concurrency-webserver
- [ ] Implement DNS in a weekend
- [ ] iximiuz container networking walkthrough
- [ ] Let's code a TCP/IP stack, through ICMP

## Alternatives and companions

| Resource | Notes |
|---|---|
| [*Computer Networks: A Systems Approach*](https://book.systemsapproach.org/) (Peterson & Davie, free) | A free alternative to Kurose & Ross. |
| *TCP/IP Illustrated, Vol. 1*, 2e (Fall & Stevens) | The reference. |
| CS:APP **Proxy Lab** *(optional)* | A concurrent caching HTTP proxy. |
| [alex/what-happens-when](https://github.com/alex/what-happens-when) | "What happens when you type a URL", in exhaustive detail. |
