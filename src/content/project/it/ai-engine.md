---
title: "Motore per workflow assistiti dall'AI"
date: "2026-09-10"
description: "Un motore modulare che combina attività assistite da LLM, automazioni deterministiche e revisione umana."
---

# Motore per workflow assistiti dall'AI

## Panoramica

Il progetto esplora come i modelli linguistici possano supportare un workflow software più ampio senza diventarne l'unico livello decisionale. Il sistema combina attività assistite dall'AI con passaggi deterministici, validazione e revisione umana esplicita.

## Focus ingegneristico

- Separazione di prompt, orchestrazione e regole di business in moduli contenuti.
- Validazione degli output strutturati prima del passaggio successivo.
- Decisioni importanti verificabili, evitando automazioni opache.
- Componenti sviluppati con test e stati di errore chiari.

## Architettura

Servizi TypeScript coordinano il workflow ed espongono operazioni piccole e testabili. n8n gestisce alcune integrazioni e attività pianificate, mentre le chiamate agli LLM sono isolate dietro interfacce definite, permettendo di evolvere modelli e prompt in modo indipendente.

## Tecnologie

`TypeScript` · `API LLM` · `n8n` · `API REST` · `TDD`
