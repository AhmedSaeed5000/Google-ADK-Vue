# CHANGED: interactivity and agent-capability page agents on port 8506 (QA-RULES §4).
# start-all.sh: uv run --env-file .env uvicorn pages_interact:app --port 8506
# Only State Streaming shows how its agent is served (src/agent_server.py, used as written); the others are
# wrapped and mounted the way the ADK quickstart serves its agent (main.py: ADKAgent + add_adk_fastapi_endpoint),
# at the path my-copilot-app/server.runtime.ts calls. Each mount is isolated so one broken page module cannot
# take the others down; the traceback goes to logs/backend-8506.log.
import importlib
import traceback

from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

app = FastAPI()  # CHANGED: one app for the group


def _wrap(agent, app_name: str) -> ADKAgent:  # CHANGED: the quickstart's ADKAgent options
    return ADKAgent(
        adk_agent=agent,
        app_name=app_name,
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
    )


def _attr(module: str, name: str):  # CHANGED
    return getattr(importlib.import_module(module), name)


def _mount(path: str, build) -> None:  # CHANGED
    try:
        add_adk_fastapi_endpoint(app, build(), path=path)
        print(f"[pages_interact] mounted {path}", flush=True)
    except Exception:
        print(f"[pages_interact] FAILED {path}", flush=True)
        traceback.print_exc()


def _streaming() -> ADKAgent:
    shared_state_streaming_agent = _attr("agents.shared_state_streaming_agent", "shared_state_streaming_agent")  # CHANGED: import
    SHARED_STATE_STREAMING_PREDICT_STATE = _attr("agents.shared_state_streaming_agent", "SHARED_STATE_STREAMING_PREDICT_STATE")  # CHANGED: import
    # Doc: vue/google-adk/shared-state/streaming, src/agent_server.py, verbatim:
    middleware = ADKAgent(
        adk_agent=shared_state_streaming_agent,
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
        predict_state=SHARED_STATE_STREAMING_PREDICT_STATE,
        streaming_function_call_arguments=True,
    )
    return middleware


_mount("/shared-state", lambda: _wrap(_attr("agents.shared_state_read_write_agent", "shared_state_read_write_agent"), "shared_state"))
_mount("/shared-state-streaming", _streaming)
_mount("/hitl", lambda: _wrap(_attr("agents.hitl_in_chat_agent", "hitl_in_chat_agent"), "hitl"))
_mount("/subagents", lambda: _wrap(_attr("agents.subagents_agent", "subagents_root_agent"), "subagents"))
_mount("/agent-app-context", lambda: _attr("agent_app_context", "adk_agent"))  # the page's own ADKAgent
