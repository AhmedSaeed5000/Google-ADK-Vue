# Doc: vue/google-adk/generative-ui/tool-rendering, src/agents/tool_rendering_common.py, verbatim.
# The page shows only this tool; no agent uses it (agent: agent_tool_rendering.py).
from __future__ import annotations

from random import choice, randint

from google.adk.tools import ToolContext


def get_weather(tool_context: ToolContext, city: str) -> dict:  # CHANGED: doc names it `location`, but the page's WeatherToolCard reads `parameters.city` (empty heading)
    """Get the current weather for a given location."""
    return {
        "city": city,  # CHANGED: doc: location
        "temperature": 68,
        "humidity": 55,
        "wind_speed": 10,
        "conditions": "Sunny",
    }

