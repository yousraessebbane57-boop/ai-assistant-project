from flask import Blueprint, jsonify, request

from services.ai_service import generate_content
from services.openai_service import OpenAIServiceError

ai_blueprint = Blueprint("ai", __name__)


def _extract_text():
    payload = request.get_json(silent=True) or {}
    text = (payload.get("text") or "").strip()

    if not text:
        return None, (jsonify({"error": "The 'text' field is required."}), 400)

    return text, None


def _extract_user_id():
    payload = request.get_json(silent=True) or {}
    user_id = payload.get("user_id")

    try:
        return int(user_id) if user_id else None
    except (TypeError, ValueError):
        return None


def _generate(feature):
    text, error_response = _extract_text()
    if error_response:
        return error_response

    try:
        output, history = generate_content(feature, text, user_id=_extract_user_id())
    except OpenAIServiceError as exc:
        return jsonify({"error": str(exc)}), 502

    return jsonify(
        {
            "output": output,
            "generated_output": output,
            "history": history.to_dict(),
        }
    )


@ai_blueprint.post("/generate-email")
def generate_email():
    return _generate("generate-email")


@ai_blueprint.post("/client-reply")
def client_reply():
    return _generate("client-reply")


@ai_blueprint.post("/generate-reply")
def generate_reply():
    return _generate("generate-reply")


@ai_blueprint.post("/summarize")
def summarize():
    return _generate("summarize")


@ai_blueprint.post("/organize-tasks")
def organize_tasks():
    return _generate("organize-tasks")


@ai_blueprint.post("/translate-correct")
def translate_correct():
    return _generate("translate-correct")
