# Project context: Down the Stack

Handoff notes for anyone (human or agent) picking up this repo. Read this before changing the curriculum: several decisions here were made, reversed, and settled, and the reasons matter.

## What this is

A **personal learning curriculum**, published as an Astro Starlight site. It is a **curated, sequenced list of existing resources** (books, lecture series, labs, tutorials): which resource, which chapters, in what order, and roughly how many hours. It is **not** original teaching material.

- Repo: `bradleyburgesscc/linux-learning` (public)
- Working branch: `claude/beautiful-ritchie-0i8gz9`. **`main` does not exist yet.** The repo was empty before this work.
- Intended URL once deployed: https://bradleyburgesscc.github.io/linux-learning/

## Who it's for

- A full-stack engineer: ~18 months professional (.NET, Flutter) after ~8 years of hobby web development (TS/React/Node, Python/Django), plus some Java. Daily Linux user for ~15 years (Ubuntu → Arch → Debian), with some self-hosting, Ansible and Docker.
- **Goals:**
  - understand Linux and networking deeply;
  - stop being intimidated by any language or concept;
  - be ready to pivot to platform, infra or SRE work in **~18 months**;
  - microcontrollers as a hobby (not a career).
- **Career pivot vs. personal mastery:** the user weights them **equally**.
- **Constraints:** **~6 hours/week** (≈470 h over 78 weeks). The day job uses **Azure and Azure DevOps**; the user can ask for more infra work but can't own it outright. Hardware: a Pi 4 and a home server, with a Pico 2 W planned.
- **Learning style:** project-based, and wants to **write lots of code**. Likes books, videos and reading too, but **does not want months of only reading**. Prefers **one main resource per phase** over jumping between many. **No exercises or puzzles.** Nothing outdated, nothing that's a slog. Likes the *idea* of mastering C, but doesn't need or want C-language mastery.

## Hard rules (from the user)

1. **Curate, don't author.** The user explicitly said: "I don't want you to write the actual material. You're compiling resources." No essays, invented exercises, checkpoint questions, or advice prose on the site. Projects must come from existing resources (labs, course projects, guided tutorials). Short notes in the "Use" column and on the Modern alternatives page are fine.
2. **No exercise-style labs.** Dropped: CS:APP Data Lab, Bomb Lab, Attack Lab; Kurose & Ross Wireshark labs; book practice problems; OSTEP homework. Kept, because they're real programs with test harnesses: Malloc Lab, Shell Lab, Proxy Lab (optional), OSTEP projects, MIT 6.1810 xv6 labs.
3. **The user owns the CS:APP Global Edition.** Its practice and homework problems are unreliable, so the plan must never depend on them. Labs come from the CS:APP website; the 15-213 lectures are the check on understanding.

## Structure (current)

| # | Phase | Weeks | ~h | Spine | Projects |
|---|---|---|---|---|---|
| 0 | Setup | 1 | 6 | — | — |
| 1 | C and the machine | 13 | 78 | Beej's C guide → CS:APP ch. 1–3, 6–7, 9 + 15-213 lectures | OSTEP initial-utilities, Build Your Own Text Editor (kilo), Malloc Lab |
| 2 | Linux and OS internals | 13 | 78 | OSTEP, with CS:APP ch. 8, 10, 12 | Shell Lab (or OSTEP `wish`), OSTEP `pzip`, 6.1810 util + syscall labs, LKMPG modules |
| 3 | Networking | 12 | 72 | Kurose & Ross (top-down order) + authors' lectures; CS:APP ch. 11 | DNS in a weekend, TINY web server, Build Your Own Redis, iximiuz container networking, saminiir TCP/IP stack |
| 4 | Go and containers | 8 | 48 | *Learning Go*, 2e | Learn Go with Tests ("Build an application"), Liz Rice's Containers From Scratch, Linux containers in 500 lines (C) |
| 5 | Platform engineering | 16 | 96 | None (multi-tool); main resources marked ★ | Terraform (Azure), Kubernetes the Hard Way, Kubebuilder CronJob tutorial, Prometheus/OTel, Argo CD/Flux, killer.sh, CKA |
| 6 | Pivot preparation | 6 | 36 | SadServers | 20+ SadServers scenarios |
| | Buffer | 9 | — | | |

**Parallel tracks:**

- **Homelab:** resources for self-hosting on the server and Pi 4.
- **Azure:** resources for the user's work stack.
- **Microcontrollers (Pico 2 W):** hobby time, outside the 6 h/week.

**Other pages:**

- **Beyond month 18:** Crafting Interpreters, Rust, distributed systems, databases, deeper Linux, Nand2Tetris.
- **Reference:**
  - Bookshelf: books only.
  - Hardware list.
  - Modern alternatives: older techniques in the material vs. what's used today.

## Decision log

| Decision | Why | Status |
|---|---|---|
| Bottom-up order: C → OS → networking → Go/containers → platform | Platform tools are automation over Linux primitives; depth is the differentiator | Settled |
| **CS:APP** as the C/systems spine, over OSTEP, TLPI, Dive into Systems, Nand2Tetris | Broadest single resource, programmer's perspective, lectures by the authors, code-heavy labs with test drivers | Settled. *Dive into Systems* listed as the gentler alternative. |
| **Beej** as the C on-ramp; Modern C optional; K&R removed | User wants fast and current, not a slog | Settled |
| Curated list only (rule 1 above) | User's explicit instruction | Settled |
| Drop exercise-style labs; add guided code projects (kilo, Build Your Own Redis, etc.) | User wants projects and lots of code | Settled |
| One spine per phase where possible | User dislikes jumping between resources | Applied to Phases 3–4; Phases 1–2 keep the original interleave (see next row) |
| **Merged Phases 1+2 into one CS:APP-led phase → reverted** | The merge removed the CS:APP↔OSTEP jumping, but cut kernel-side and Linux-specific depth. The user preferred the original unmerged plan. | **Reverted.** Don't re-merge without asking. |
| Phase 1 has a project in every stretch | User: "I definitely don't want 6 months of only reading" | Settled |
| Sockets and TINY moved into Phase 3 | Needed once Phases 1–2 were unmerged (CS:APP ch. 11 lives there) | Settled |
| *Learning Go* 2e over *The Go Programming Language* | GOPL (2015) predates generics and modules | Settled |
| "Going further" section in Phase 1: Build Your Own Lisp, Crafting Interpreters | User request | Settled |
| Modern alternatives page (epoll/io_uring, perf, cgroups v2, C23, ARM64, HTTP/3, nftables, Gateway API, OpenTofu…) | User asked to know "the latest" | Settled |
| AZ-400 marked as retiring (1 Feb 2027); DDIA 2nd edition noted; "Pico 2 W with headers" (not "WH") | Corrections from link and fact checks | Settled |

## Conventions (keep these when editing)

- **Phase page layout:**
  - frontmatter `title` and `sidebar.order`;
  - a `**N weeks · ~H h · months X–Y**` line;
  - `**Spine:**` and `**Code:**` lines, and a "Covers:" line on Phases 1, 2 and 5;
  - one table: `Weeks | Resource | Use | ~h`;
  - then the sections `## Projects` (checkboxes), `## Where the material is dated`, `## Alternatives and companions`.
- **Markers:** ★ marks the phase's spine/main resource; `**Project:**` marks something built; *(optional)* marks things to cut first.
- **Hours:** row hours should sum to roughly the phase header (currently within ~3 h for every phase).
- **Internal links are relative** (e.g. `../../phases/03-networking/`) so the site works under the `/linux-learning` base path and can be nested inside another Starlight site.
- Phase numbers must agree across `index.md`, `start/roadmap.md`, phase pages, tracks ("Pairs with" / "Related phase"), and `reference/bookshelf.md` (Phase column).
- When adding a project to a phase, also add it to the "All projects" list in `start/roadmap.md`.

## Tech

- Astro 7.5 + Starlight 0.43. Content: plain Markdown in `src/content/docs/` (no MDX, no custom components).
- `astro.config.mjs`:
  - `site` + `base: '/linux-learning'`;
  - sidebar groups use `items: [{ autogenerate: { directory } }]`. Starlight ≥0.39 removed group-level `autogenerate` with `label`.
- `public/progress.js` + `src/styles/custom.css`:
  - makes Markdown task-list checkboxes clickable, saves them per page in localStorage, and shows a counter;
  - loaded via `head` in the config, with a **hard-coded `/linux-learning/` path**.
- `.github/workflows/deploy.yml`: GitHub Pages deploy on push to `main` (Pages must be enabled: Settings → Pages → Source: GitHub Actions).
- **Commands:**
  - `npm run dev`;
  - `npm run build`;
  - `npm run check-links`: run after `build`; checks every internal link in `dist/` resolves.

## Verification status

- **Internal links:** all resolve (`npm run check-links`).
- **External links:** checked in three batches.
  - GitHub URLs were fetched directly.
  - Most other hosts are blocked from the cloud sandbox, so they were confirmed via web search only.
- **Worth a manual click:**
  - the *Modern C* free-edition link (`gustedt.gitlabpages.inria.fr/modern-c/`): never confirmed;
  - the Kurose & Ross Wireshark labs page (no longer used, but listed history);
  - `en.cppreference.com/w/c`: the site migrated; probably fine;
  - `man7.org` epoll page, the Clang ASan docs and the Cilium docs: blocked, but long-standing.
- **Facts confirmed:**
  - Build Your Own Redis uses `poll` (not `epoll`) and says `epoll` is better for real projects;
  - Learning Go 2e's final chapter (16) covers reflect/unsafe/cgo;
  - KTHW uses four Debian 12 machines;
  - CKA includes two killer.sh sessions;
  - RP2350 has Arm and RISC-V cores, and the SDK builds for RISC-V with `PICO_PLATFORM=rp2350-riscv`.

## Open items

- [ ] **Get it deployed:** create `main` from the working branch (or merge a PR), then enable Pages. The user was asked whether to open a PR and hasn't answered.
- [ ] **Sidebar behaviour:** the user asked how to stop the sidebar opening automatically. Explained:
  - left-sidebar groups accept `collapsed: true`, but the group containing the current page is always forced open (`sidebarGroupHasCurrent(entry) || !entry.collapsed` in `SidebarSublist.astro`), and open/closed state persists per session on desktop;
  - the right-hand TOC is controlled by `tableOfContents` (levels, or `false` site-wide or per page);
  - waiting on which one they meant, and whether to set groups to `collapsed: true`.
- [ ] **Possible merge into another Starlight site:** the user asked how easy it would be. Answer:
  - copy `src/content/docs/*` into a subfolder; relative links keep working;
  - add sidebar groups pointing at the subfolder;
  - optionally bring `progress.js`/CSS and fix its hard-coded path;
  - the progress script and CSS apply site-wide.

  No target repo named yet. The session's GitHub access is limited to this repo; another repo must be attached first.
- [ ] Manually click the unverified external links above.

## Out of scope / don't

- Don't write teaching content, exercises, or checkpoint questions (rule 1).
- Don't re-merge Phases 1 and 2.
- Don't reintroduce Data Lab, Bomb Lab, Attack Lab, Wireshark labs, or homework.
- Don't recommend the North American CS:APP edition as required.
