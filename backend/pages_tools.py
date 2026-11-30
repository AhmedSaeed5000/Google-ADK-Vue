# CHANGED: page agents for the Vue pages whose agent must see browser tools, one FastAPI app on port 8502 (QA-RULES §4).
# start-all.sh: uv run --env-file .env uvicorn pages_tools:app --port 8502
# None of these pages shows an agent or how it is served; each mount is the ADK Frontend Tools agent
# (agent_frontend_tools.py, ADDED) wrapped and served the way the ADK quickstart serves its agent (main.py:
# ADKAgent + add_adk_fastapi_endpoint), at the path my-copilot-app/server.runtime.ts calls.
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

from agent_frontend_tools import agent as frontend_tools_agent

app = FastAPI()  # CHANGED: one app for the group


def _wrap(agent, app_name: str) -> ADKAgent:  # CHANGED: the quickstart's ADKAgent options
    return ADKAgent(
        adk_agent=agent,
        app_name=app_name,
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
    )


for _name in ["frontend-tools", "tool-based", "mcp-apps", "governed-actions", "webmcp"]:
    add_adk_fastapi_endpoint(app, _wrap(frontend_tools_agent, _name.replace("-", "_")), path=f"/{_name}")
