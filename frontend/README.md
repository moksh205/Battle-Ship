# CodeFleet Battleship Cup

A student competition web app concept that mixes classic Battleship with coding challenges.

## Core game loop

1. Login with student ID
2. Find a live 1v1 match
3. Match allotment
4. Ship placement
5. Battle phase starts
6. A challenge appears
7. If the player solves it, they earn one bomb attack
8. Board updates
9. Next challenge appears
10. Winner is declared
11. Rating updates
12. Leaderboard updates

## Confirmed rules

- Login method: student ID
- Match type: live 1v1
- Rules page: visible before login and after login
- Challenge types: mixed MCQ and coding
- MCQ timer: 60 seconds
- Coding timer: 120 seconds
- Turn rule: solve the challenge to place one bomb, fail and the turn passes
- Hosting target: free-friendly stack using React, Supabase, and Vercel

## Version one recommendation

To keep the first release practical on free hosting, start with these coding languages:

- C
- C++
- Java
- Python
- JavaScript

If you want true "any language" support later, connect an external judge API or code execution service in a later version.

## Suggested architecture

- Frontend: React + Vite
- Auth: Supabase Auth or a custom student ID table with session handling
- Database: Supabase Postgres
- Realtime: Supabase Realtime for match state updates
- Hosting: Vercel
- Challenge engine:
  - MCQ stored in database
  - Coding problems stored with test cases
  - Judge integration added after the first playable version

## Important tables to create later

- `students`
- `matches`
- `match_players`
- `ships`
- `moves`
- `challenges`
- `challenge_attempts`
- `ratings`
- `leaderboard_snapshots`

## Current state

This repository currently contains:

- a pixel-style game landing page
- public rules section
- match flow section
- battle preview with ship-shaped board cells
- challenge examples
- leaderboard concept

## Folder structure

- `src/components` for reusable UI pieces
- `src/data` for editable content like rules, leaderboard, and questions later
- `src/theme` for swappable visual themes
- `src/App.jsx` for page assembly

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Next recommended steps

1. Add routing for public rules, login, lobby, match, and leaderboard pages
2. Set up Supabase project and environment variables
3. Create student ID authentication flow
4. Add matchmaking and match state tables
5. Build ship placement interactions
6. Add MCQ engine
7. Add coding challenge submission flow
8. Connect judge/test case validation
9. Add post-match rating logic
10. Add admin panel for challenge management
