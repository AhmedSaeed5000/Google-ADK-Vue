# ADDED: Tool Call Rendering (Vue) shows only the get_weather tool (agents/tool_rendering_common.py) and says "the
# matching backend must expose a tool named get_weather"; it never shows the agent that exposes it. Stand-in agent:
# an LlmAgent with that tool, built like the ADK quickstart's agent.
from google.adk.agents import LlmAgent

from agents.shared_chat import get_model, stop_on_terminal_text
from agents.tool_rendering_common import get_weather

tool_rendering_agent = LlmAgent(
    name="ToolRenderingAgent",
    model=get_model(),
    instruction="When the user asks about the weather somewhere, call get_weather with that location.",
    tools=[get_weather],
    after_model_callback=stop_on_terminal_text,
)
