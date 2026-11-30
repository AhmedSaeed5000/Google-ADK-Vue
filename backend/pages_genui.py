# CHANGED: generative UI page agents on port 8504 (QA-RULES §4).
# start-all.sh: uv run --env-file .env uvicorn pages_genui:app --port 8504
#   /tool-rendering   agent_tool_rendering.py (ADDED agent around the page's get_weather tool)
#   /state-rendering  agents/shared_state_streaming_agent.py, served by the page's own src/agent_server.py block
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from fastapi import FastAPI

from agent_tool_rendering import tool_rendering_agent
from agents.shared_state_streaming_agent import (  # CHANGED: import (the page's agent_server.py never shows it)
    SHARED_STATE_STREAMING_PREDICT_STATE,
    shared_state_streaming_agent,
)

app = FastAPI()  # CHANGED: the page's agent_server.py uses an `app` it never creates

add_adk_fastapi_endpoint(  # CHANGED: served the way the ADK quickstart serves its agent
    app,
    ADKAgent(
        adk_agent=tool_rendering_agent,
        app_name="tool_rendering",
        user_id="demo_user",
        session_timeout_seconds=3600,
        use_in_memory_services=True,
    ),
    path="/tool-rendering",
)

# Doc: vue/google-adk/generative-ui/state-rendering, src/agent_server.py, verbatim apart from the path.
middleware = ADKAgent(
    adk_agent=shared_state_streaming_agent,
    user_id="demo_user",
    session_timeout_seconds=3600,
    use_in_memory_services=True,
    predict_state=SHARED_STATE_STREAMING_PREDICT_STATE,
    streaming_function_call_arguments=True,
)
add_adk_fastapi_endpoint(app, middleware, path="/state-rendering")  # CHANGED: path (doc: /shared-state-streaming)
