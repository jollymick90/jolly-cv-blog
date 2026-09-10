---
title: "Scalable Geospatial Data Platform"
date: "2025-12-01"
description: "A web GIS platform for navigating large spatial datasets through interactive maps and secure APIs."
---

# Scalable Geospatial Data Platform

## Overview

This project brings large geospatial datasets into a web interface where users can explore layers, apply filters, and inspect map features without working directly with the underlying GIS infrastructure.

## Architecture

- React and Angular interfaces for map-centric workflows.
- Spring Boot APIs for application logic and data access.
- PostgreSQL with PostGIS for spatial storage and queries.
- GeoServer for interoperable WMS and WFS map services.
- Keycloak for authentication and role-based access.

## Engineering focus

Spatial indexes, bounding-box queries, caching, and materialized views keep map interactions responsive as data volumes grow. The frontend requests only the layers and geographic areas needed for the current view, reducing unnecessary transfer and rendering work.

## Technologies

`React` · `Angular` · `Spring Boot` · `PostgreSQL/PostGIS` · `GeoServer` · `Keycloak`
