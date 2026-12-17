---
title: 'pregnantbattery'
tagline: 'Your phone''s battery isn''t "optimizing." It''s dying. Local Android bug-report battery & thermal autopsy dashboard.'
category: 'opensource'
liveUrl: 'https://battery.nipun.is-a.dev/'
repoUrl: 'https://github.com/sanszerif/pregnantbattery'
status: 'production'
owner: 'Nipun Kariyawasam'
ownerHandle: 'sanszerif'
languages: ['TypeScript', 'CSS', 'Shell', 'HTML']
stars: 2
forks: 0
techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Recharts']
featuredOrder: 4
---

## Structural Overview

pregnantbattery is a local browser diagnostic dashboard that parses Android bug-report `.zip` archives directly on your device—with zero server uploads—to surface battery health, charge cycles, thermal headroom, and wakelock drain.

## Engineering Intent

Replaces opaque OS battery percentages and server-backed telemetry with instant client-side autopsies of subsystem power share, BCL load brownouts, Wi-Fi/radio drain, timeline scrubbers, and 3D chassis thermal sensors.

- 100% local in-browser Android bugreport `.zip` parsing with zero uploads.
- Tracks battery health, charge cycles, wakelocks, and BCL load brownouts.
- Interactive timeline scrubber and 3D chassis thermal sensor visualization.
