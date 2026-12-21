---
title: 'Batting Planner'
tagline: 'A mobile-first PWA for Sri Lanka Cricket batting practice planning, live ball-by-ball scoring, 3D wagon wheels, and Excel reports.'
category: 'web'
liveUrl: 'https://pramudithan.github.io/batting-planner/'
repoUrl: 'https://github.com/PramudithaN/batting-planner'
status: 'production'
owner: 'Pramuditha Nadun'
ownerHandle: 'PramudithaN'
languages: ['TypeScript', 'CSS', 'HTML', 'JavaScript']
stars: 0
forks: 0
techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Three.js', 'ExcelJS']
featuredOrder: 1
---

## Structural Overview

Batting Planner is a mobile-first progressive web application built for Sri Lanka Cricket practice sessions, combining 2-step day setup, concurrent live ball-by-ball scoring, interactive 3D Three.js wagon wheels, and Excel report generation.

## Engineering Intent

Replaces manual clipboard and spreadsheet tracking in net sessions with role-based PIN access (`master`, `coach`, `viewer`), concurrent `(station, player)` locking to prevent multi-coach overwrites, and real-time analytics filtered by station, player, and bowling style.

- Interactive 3D WebGL cricket stadium wagon wheel (Three.js) with camera presets and parabolic shot trajectories.
- Live ball-by-ball pitch map (`Length x Line`), shot categorization, and concurrent multi-coach station locking.
- Role-based 4-digit PIN authentication, 35-player squad pool presets, and structured ExcelJS report exports.
