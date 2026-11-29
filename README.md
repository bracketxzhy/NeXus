<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/public/media/nexus-wordmark.png" />
    <source media="(prefers-color-scheme: light)" srcset="website/public/media/nexus-wordmark-light.png" />
    <img src="website/public/media/nexus-wordmark.png" alt="NeXus" width="240" />
  </picture>
</p>

<h1 align="center">NeXus</h1>

<p align="center">
  A local-first, AI-powered desktop workspace for personal knowledge, tasks, and scheduling.
</p>

<p align="center">
  <a href="https://bracketxzhy.github.io/NeXus/">Official Website</a> ·
  <a href="https://bracketxzhy.github.io/NeXus/zh-cn/">中文介绍</a> ·
  <a href="https://github.com/bracketxzhy/NeXus/releases">Releases</a>
</p>

> **Coming soon:** The open-source desktop application and Windows installer are scheduled for release in November 2026.

## Overview

NeXus connects fragmented personal information into a unified workspace. It combines local data indexing, retrieval-augmented generation (RAG), AI-assisted workflows, and deterministic scheduling to help users turn information into actionable plans while retaining control over their data.

## Technical architecture

| Layer | Technology |
| --- | --- |
| Desktop | Electron, React, TypeScript, Vite |
| Backend | Python, FastAPI |
| Data storage | SQLite, FTS5, Alembic |
| AI | LLM APIs, RAG, structured agent workflows |
| Integrations | OAuth 2.0, Google APIs, Microsoft APIs, IMAP, CalDAV, Blackboard |
| Security | Windows Credential Manager, explicit approval for external writes |

### Core engineering principles

- **Local-first architecture:** Workspace records and document indexes are stored on the user's device.
- **Source-grounded RAG:** Local retrieval supplies relevant evidence to configurable LLM providers, with references back to the original records.
- **AI workflows:** Structured pipelines support information classification, task extraction, and contextual question answering.
- **Deterministic planning:** Task dependencies, deadlines, duration estimates, and calendar constraints inform scheduling.
- **Human-in-the-loop:** Read-only synchronization by default, with explicit approval for supported external changes and AI synthesis.
- **Provider flexibility:** Configurable external LLM APIs without requiring a locally deployed model.

## Interface preview

<p align="center">
  <img src="website/public/media/home.webp" alt="NeXus Home" width="90%" />
</p>

<p align="center">
  <img src="website/public/media/calendar.webp" alt="Calendar" width="48%" />
  <img src="website/public/media/knowledge.webp" alt="Context" width="48%" />
</p>

See the [official website](https://bracketxzhy.github.io/NeXus/) for the full feature overview and interface gallery.

## Release status

- [x] Product website
- [ ] Open-source desktop application
- [ ] Windows installer

The product website source is available in [`website/`](website/). Application source code, installation instructions, and release packages will be published with the upcoming release.

---

Developed by [Stefan Zhang](https://github.com/bracketxzhy).
