#!/usr/bin/env bash
# HARNESS: starts Google ADK (Python) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8501 ADK quickstart agent (backend/main.py; the Vue quickstart shows no ADK agent, FINDINGS.md #1)
#   8502 page agents: frontend tools (backend/pages_tools.py)
#   8504 page agents: generative UI (backend/pages_genui.py)
#   8506 page agents: shared state, HITL, agent capabilities (backend/pages_interact.py)
#   8500 runtime (my-copilot-app/server.runtime.ts; doc: 8200), one runtime per path prefix
#   8505 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5150 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY; GOOGLE_API_KEY for State Streaming, on Gemini), my-copilot-app/.env.intelligence
# (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env uvicorn main:app --port 8501 > ../logs/backend-8501.log 2>&1) &
(cd backend && uv run --env-file .env uvicorn pages_tools:app --port 8502 > ../logs/backend-8502.log 2>&1) &
(cd backend && uv run --env-file .env uvicorn pages_genui:app --port 8504 > ../logs/backend-8504.log 2>&1) &
(cd backend && uv run --env-file .env uvicorn pages_interact:app --port 8506 > ../logs/backend-8506.log 2>&1) &
cd my-copilot-app
(PORT=8500 npx tsx server.runtime.ts > ../logs/runtime-8500.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8505 via the doc's PORT override
(PORT=8505 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8505.log 2>&1) &
(npm run dev > ../logs/vite-5150.log 2>&1) &
wait
