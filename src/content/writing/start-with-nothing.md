---
title: Start with nothing
description: Why barevoid is called barevoid, and what it is for.
date: 2026-12-02
---

barevoid comes from two words, bare and void. Bare is simplicity: nothing you
didn't ask for. Void is the space everything begins in.

Put together, they describe how I want to build software: from the ground up,
without unnecessary complexity. Start from first principles, challenge the
conventions that are only there because they were there before, and build
with purpose. In one sentence: start with nothing, build what matters.

## What that looks like

The first thing barevoid makes is zelk, an agent loop for Go. It runs the loop
of a coding agent and nothing else. The program it runs in decides the rest:
where sessions are stored, how tools are isolated, how work is scheduled and
how it all reaches the user.

That is the pattern for everything barevoid makes. Each tool does one job. It
starts as a library you can embed, and the apps are built on that library the
way yours would be. Its state lives in plain files you can read. And it is MIT
licensed.

## What comes next

zelk is in pre-release, and its source opens with the first release. barevoid
isn't a company: right now it's just me and these projects, and I'm looking
for people who want to contribute to them and build things this way. It's
open-source work, not a paid role. If that's you, write to
[contact@barevoid.com](mailto:contact@barevoid.com) with something you've
made.
