# ADDED: the Vue quickstart sets up only BuiltInAgent and never connects an ADK agent (FINDINGS.md #1), and most
# Vue guide pages show no agent of their own. This is main.py from the ADK quickstart
# (docs.copilotkit.ai/google-adk/quickstart), verbatim apart from CHANGED lines, used by the Vue pages that show
# no backend. start-all.sh: uv run --env-file .env uvicorn main:app --port 8501
from fastapi import FastAPI
from ag_ui_adk import ADKAgent, add_adk_fastapi_endpoint
from google.adk.agents import LlmAgent
from google.adk.models.lite_llm import LiteLlm  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm

agent = LlmAgent(
    name="assistant",
    model=LiteLlm(model="openai/gpt-6-luna"),  # CHANGED: no Google key; runs on OpenAI gpt-6-luna via LiteLlm (doc uses gemini-3.8-flash)
    instruction="Be helpful and fun!"
)

adk_agent = ADKAgent(
    adk_agent=agent,
    app_name="demo_app",
    user_id="demo_user",
    session_timeout_seconds=3600,
    use_in_memory_services=True
)

app = FastAPI()
add_adk_fastapi_endpoint(app, adk_agent, path="/")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="localhost", port=8000)  # CHANGED: not used; start-all.sh runs `uvicorn main:app --port 8501` (never 8000)
