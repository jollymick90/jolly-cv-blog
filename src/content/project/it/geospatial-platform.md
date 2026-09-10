---
title: "Piattaforma geospaziale scalabile"
date: "2025-12-01"
description: "Una piattaforma web GIS per navigare grandi dataset spaziali tramite mappe interattive e API sicure."
---

# Piattaforma geospaziale scalabile

## Panoramica

Il progetto porta grandi dataset geospaziali in un'interfaccia web nella quale gli utenti possono esplorare layer, applicare filtri e consultare gli elementi della mappa senza interagire direttamente con l'infrastruttura GIS sottostante.

## Architettura

- Interfacce React e Angular per workflow incentrati sulla mappa.
- API Spring Boot per la logica applicativa e l'accesso ai dati.
- PostgreSQL con PostGIS per archiviazione e query spaziali.
- GeoServer per servizi cartografici interoperabili WMS e WFS.
- Keycloak per autenticazione e accesso basato sui ruoli.

## Focus ingegneristico

Indici spaziali, query per bounding box, caching e viste materializzate mantengono reattive le interazioni con la mappa al crescere dei dati. Il frontend richiede soltanto i layer e le aree geografiche necessarie alla vista corrente, riducendo trasferimenti e rendering non necessari.

## Tecnologie

`React` · `Angular` · `Spring Boot` · `PostgreSQL/PostGIS` · `GeoServer` · `Keycloak`
