---
title: "AI-Assisted Workflow Engine"
date: "2026-09-10"
description: "A modular workflow engine that combines LLM-assisted tasks, deterministic automation, and human review."
---

# AI-Assisted Workflow Engine

## Overview

This project explores how language models can support a broader software workflow without becoming its only decision-making layer. The system combines AI-assisted tasks with deterministic steps, validation, and explicit human review.

## Engineering focus

- Separate prompts, orchestration, and business rules into small modules.
- Validate structured outputs before passing data to another workflow step.
- Keep important decisions reviewable instead of relying on opaque automation.
- Develop workflow components with tests and clear failure states.

## Architecture

TypeScript services coordinate the workflow and expose small, testable operations. n8n handles selected integrations and scheduled tasks, while LLM calls are isolated behind well-defined interfaces so models and prompts can evolve independently.

## Technologies

`TypeScript` · `LLM APIs` · `n8n` · `REST APIs` · `TDD`
