---
title: "Phase 3: Networking"
description: From Ethernet to TLS, then sockets in C, a DNS resolver, container networking built by hand, and a userspace TCP/IP stack.
sidebar:
  order: 3
---

**12 weeks · ~72 hours · months 6–9**

## Why this phase exists

Most developers know networking as "HTTP, plus there's some TCP underneath". Platform and SRE work is mostly about what happens *between* machines. This phase covers three things: the **theory** (the layers and protocols), **network programming** (sockets in C), and **Linux networking** (namespaces, veth, bridges, routing, netfilter). The last part is what Docker and Kubernetes are built on.

## Primary resources

| Resource | Use |
|---|---|
| ***Computer Networking: A Top-Down Approach*** (Kurose & Ross) and its [lecture videos](https://gaia.cs.umass.edu/kurose_ross/) | Theory spine. The authors' own video lectures are free. |
| [*Computer Networks: A Systems Approach*](https://book.systemsapproach.org/) (Peterson & Davie, free) | Free alternative or companion, more systems-flavoured. |
| [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) | Sockets in C. The classic. |
| **CS:APP** ch. 11 and the **Proxy Lab** | Network programming the CS:APP way. |
| Ben Eater's networking videos ([YouTube](https://www.youtube.com/@BenEater)) | The physical layer: what's actually on the wire. |
| [*High Performance Browser Networking*](https://hpbn.co/) (Grigorik, free) | Latency, TCP and TLS performance, HTTP/2. |
| [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) | Every byte of a TLS handshake, explained. |
| [Implement DNS in a weekend](https://implement-dns.wizardzines.com/) (Julia Evans) | Guided DNS resolver project. |
| [iximiuz: container networking is simple](https://iximiuz.com/en/posts/container-networking-is-simple/) | Build Docker-style networking by hand. |
| [Let's code a TCP/IP stack](https://www.saminiir.com/lets-code-tcp-ip-stack-1-ethernet-arp/) | A userspace TCP/IP stack over a TAP device, in C. |
| *TCP/IP Illustrated, Vol. 1* (2nd ed., Fall & Stevens) | Reference. Look things up; don't read it front to back. |

## Week by week

### Week 1: The big picture, and links

- **Read / watch:** Kurose & Ross ch. 1, then ch. 6 (the link layer: Ethernet, MAC addresses, ARP, switches). Ben Eater's networking videos.
- **Do:** `tcpdump -i any -n` and Wireshark on your own traffic. Clear your ARP cache (`ip neigh flush`) and watch ARP happen. Read `ip -d link` output.

### Week 2: The network layer

- **Read:** Kurose & Ross ch. 4–5 (IP, addressing, CIDR, NAT, DHCP, ICMP, routing algorithms, a first look at BGP).
- **Do:** practise subnetting until it's automatic. You should be able to split a /22 into /26s on paper. Read your routing table (`ip route`, `ip rule`). Explain each hop of a `traceroute` and how traceroute uses TTL.

### Week 3: Transport

- **Read:** Kurose & Ross ch. 3 (UDP, reliable data transfer, TCP, flow control, congestion control). `man 7 tcp`.
- **Do:** capture a TCP handshake, a data transfer and a teardown in Wireshark. Use `ss -tanpi` to see connection states and congestion windows. Add latency and loss with `tc qdisc add dev lo root netem delay 100ms loss 2%` and watch a large transfer slow down.

### Weeks 4–5: Sockets in C

- **Read:** Beej's guide, all of it. CS:APP ch. 11. TLPI ch. 56–61 and 63 (sockets and `epoll`) as reference.
- **Build:** a TCP echo server → a **multi-client chat server**, first with `poll()`, then with `epoll` (edge-triggered, non-blocking sockets).
- **Build:** an **HTTP/1.1 static file server**: GET and HEAD, keep-alive, correct `Content-Length`, a 404 page. Load test it with `wrk` or `hey`.
- *(stretch)* CS:APP **Proxy Lab**: a caching, concurrent HTTP proxy.

### Week 6: DNS and the application layer

- **Read:** Kurose & Ross ch. 2 (HTTP, DNS, CDNs). HPBN chapters on HTTP/2, and its HTTP/3 and QUIC material.
- **Build:** a **DNS resolver from scratch** with *Implement DNS in a weekend*. The guide uses Python. Do it in Python to learn DNS, or in C if you want more C practice. You'll redo it in Go later anyway.
- **Do:** `dig +trace` a domain and match every step to what your resolver does.

### Week 7: TLS and PKI

- **Read:** [tls13.xargs.org](https://tls13.xargs.org/) end to end. Kurose & Ross ch. 8 (security), skimmed.
- **Do:** `openssl s_client -connect example.com:443 -showcerts`. Decode the certificate chain. Then run your own CA for the homelab (with `openssl` or `step-ca`) and issue a certificate for an internal service.

### Weeks 8–9: The Linux network stack

- **Read:** the iximiuz container networking post. `man 7 netfilter`-related pages, the [nftables wiki](https://wiki.nftables.org/), `man 8 ip-netns`.
- **Build:** **container networking by hand**. Two network namespaces, connected via veth pairs to a Linux bridge, with routing to the host and NAT (masquerade) to the internet using `nft`. Then publish a port into one namespace with DNAT, which is exactly what `docker run -p` does. Script it as `netlab.sh up/down`.
- **Understand:** the netfilter hooks (prerouting, input, forward, output, postrouting), conntrack (`conntrack -L`), and the difference between iptables and nftables.

### Weeks 10–11: A TCP/IP stack

- **Build:** follow **Let's code a TCP/IP stack**. Open a TAP device, parse Ethernet frames, answer **ARP**, then **IPv4 and ICMP**. The milestone is `ping` answered by your own code.
- *(stretch)* The TCP handshake and a minimal established state. Leave the full stack for later.
- If time runs short, stop at ICMP. That alone covers more of the stack than most people ever touch.

### Week 12: Homelab networking

- [Homelab track](../../tracks/homelab/) Phase 3: WireGuard between your server, the Pi and your laptop; your own recursive DNS; an nftables firewall policy; a reverse proxy with certificates from your CA.
- **Read (light):** Cloudflare's [Learning Center](https://www.cloudflare.com/learning/) articles on BGP, anycast and CDNs. You won't run these, but you need to be able to talk about them.

## Checkpoints

- [ ] "What happens when you type a URL and press Enter?" Answer it at the level of ARP, DNS, TCP, TLS and HTTP, with timings. (Compare with [alex/what-happens-when](https://github.com/alex/what-happens-when).)
- [ ] Split 10.20.0.0/22 into four equal subnets. What's the broadcast address of the third one?
- [ ] TCP three-way handshake, four-way close, and why TIME_WAIT exists.
- [ ] Flow control vs. congestion control.
- [ ] How does NAT work, and what is conntrack tracking?
- [ ] Trace a packet from a container to the internet: veth → bridge → routing → netfilter → NIC.
- [ ] Walk through what the client and server each prove in a TLS 1.3 handshake.
- [ ] What makes `epoll` scale where `select` doesn't? Edge- vs. level-triggered?
- [ ] A service "can't connect". Your systematic checklist: DNS? Route? Firewall? Listening? On the right interface? TLS?

## Pico 2 tie-in

The [Pico 2 track](../../tracks/microcontrollers/) milestone 4 puts the Pico 2 W on your network. Capture its traffic in Wireshark from the Pi.
