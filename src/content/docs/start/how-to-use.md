---
title: How to use this guide
description: Weekly rhythm, rules of thumb, and how progress tracking works.
---

## The weekly rhythm

Six hours goes furthest as **two short weeknight sessions and one longer weekend block**:

| Session | Length | What it's for |
|---|---|---|
| **A** (weeknight) | ~1.5 h | **Input:** read the chapter, watch the lecture. |
| **B** (weeknight) | ~1.5 h | **Exercises:** homework problems, small labs, poking at a running system. |
| **C** (weekend) | ~3 h | **Project:** the thing you build. Long uninterrupted blocks are where hard projects actually move. |

Each phase page lists its weeks as **Read / Watch → Do → Build**, which maps onto A → B → C.

## Rules of thumb

1. **Projects are the spine; reading serves them.** If a chapter doesn't help you build or debug the current project, skim it. You can always come back.
2. **Time-box everything.** Each item has a rough budget. If you're at double the budget, stop, write down where you got stuck, and move on. Being stuck is information, not failure. Revisit it in a buffer week.
3. **Done beats complete.** A shell that handles pipes but not job control is a finished project. Stretch goals are marked *(stretch)*.
4. **Type it, don't paste it.** For C in particular, typing the code yourself is part of the learning.
5. **Always compile C with the sanitizers on.** Use `-Wall -Wextra -g -fsanitize=address,undefined`. You learn far more from ASan's report than from a segfault.
6. **Read the man pages.** `man 2 fork`, `man 7 tcp`, `man 7 namespaces`. By the end you should reach for them before a search engine.
7. **Keep a learning log.** Two or three lines per session in `log/YYYY-MM.md`: what you did, what confused you, what clicked. It becomes your blog posts, interview stories and review notes.
8. **Explain it to check it.** Every phase ends with **checkpoints**, questions you should be able to answer out loud, with no notes, in under two minutes. If you can't, that's what your next buffer week is for.

## Progress tracking

Every checkbox on this site is clickable and remembered **in your browser** (localStorage). For progress that follows you across machines, edit the Markdown (`- [ ]` → `- [x]`) and commit. The site is just Markdown in `src/content/docs/`.

## Where the code goes

Keep project code in a separate repo (e.g. `down-the-stack-projects`), one folder per project. A public repo of small, well-written systems projects with good READMEs is a strong portfolio for a pivot.

## If you fall behind

You will, and that's what the buffer weeks are for. If you're more than about four weeks behind, **cut, don't compress**. Drop the stretch goals and optional items for the current phase. Never cut the checkpoints.

## Choosing between resources

Where two resources are listed for the same thing (e.g. a book *or* a video series), pick one. The first listed is the recommendation; the others are alternatives or extra reading for when something doesn't click.
