import os
import logging

from openai import OpenAI

logger = logging.getLogger(__name__)

FEATURE_PROMPTS = {
    "generate-email": {
        "label": "professional email",
        "instructions": (
            "Write a polished professional email. Include a clear subject line, "
            "a courteous opening, concise body, next steps, and a professional sign-off. "
            "Use the same language as the user's input when possible."
        ),
    },
    "client-reply": {
        "label": "client reply",
        "instructions": (
            "Write a clear, empathetic, and professional client reply. Address the "
            "client's concern directly, keep the tone calm, and include a practical next step. "
            "Use the same language as the user's input when possible."
        ),
    },
    "generate-reply": {
        "label": "client reply",
        "instructions": (
            "Write a clear, empathetic, and professional client reply. Address the "
            "client's concern directly, keep the tone calm, and include a practical next step. "
            "Use the same language as the user's input when possible."
        ),
    },
    "summarize": {
        "label": "summary",
        "instructions": (
            "Summarize the text into a concise, useful synthesis. Preserve the important "
            "decisions, facts, risks, and next actions. Use bullets when that improves clarity. "
            "Use the same language as the user's input when possible."
        ),
    },
    "organize-tasks": {
        "label": "task plan",
        "instructions": (
            "Organize the raw notes into an actionable task list. Group related work, identify "
            "priorities, owners or dependencies if implied, and suggest a practical order of execution. "
            "Use the same language as the user's input when possible."
        ),
    },
    "translate-correct": {
        "label": "corrected text",
        "instructions": (
            "Correct grammar, spelling, tone, and clarity. If translation is implied, translate "
            "naturally; otherwise improve the original language. Keep the meaning intact."
        ),
    },
}


class OpenAIServiceError(RuntimeError):
    pass


def generate_ai_response(feature, text):
    api_key = os.getenv("OPENAI_API_KEY", "").strip()

    if not api_key or api_key == "MY_API_KEY_HERE":
        raise OpenAIServiceError("OpenAI API key is not configured.")

    prompt_config = FEATURE_PROMPTS.get(feature)

    if not prompt_config:
        raise OpenAIServiceError(f"Unsupported AI feature: {feature}")

    client = OpenAI(api_key=api_key)
    model = os.getenv("OPENAI_MODEL", "gpt-4.1-mini").strip() or "gpt-4.1-mini"

    try:
        response = client.responses.create(
            model=model,
            instructions=(
                "You are an expert SaaS AI assistant for business productivity. "
                "Return only the generated content, ready for the user to use."
            ),
            input=(
                f"Task: Generate a {prompt_config['label']}.\n\n"
                f"Instructions: {prompt_config['instructions']}\n\n"
                f"User input:\n{text}"
            ),
        )
    except Exception as exc:
        logger.exception("OpenAI request failed: %s", exc)
        print(f"Exact OpenAI error: {exc}", flush=True)
        raise OpenAIServiceError(str(exc)) from exc

    output = (getattr(response, "output_text", None) or "").strip()

    if not output:
        raise OpenAIServiceError("OpenAI returned an empty response.")

    return output
