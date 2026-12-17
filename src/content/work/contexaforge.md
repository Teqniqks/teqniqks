---
title: 'ContexaForge'
tagline: 'AI-powered CLI that analyzes codebases and generates tailored context, rules, and workflows for coding agents.'
category: 'opensource'
repoUrl: 'https://github.com/Peenaka/ContexaForge'
status: 'production'
owner: 'Peenaka Wedamulla'
ownerHandle: 'Peenaka'
languages: ['JavaScript']
stars: 0
forks: 0
techStack: ['JavaScript', 'Node.js CLI', 'Zero-Dependency', 'Agent Context']
featuredOrder: 2
---

## Structural Overview

ContexaForge is a zero-dependency Node.js CLI that inspects local repositories—detecting languages, frameworks, and test suites—to synthesize tailored `AGENTS.md`, `GEMINI.md`, `QA_AUTOMATION.md`, and `AgenticImplementation.md` files.

## Engineering Intent

Designed to bridge raw source trees and AI coding agents with repeatable, deterministic CLI commands rather than manual prompt copying.

- Zero-dependency Node.js CLI with automated stack and test detection.
- Generates tailored `AGENTS.md`, `GEMINI.md`, and QA/implementation workflows.
- Appends generated artifacts to `.gitignore` automatically to keep git history clean.
