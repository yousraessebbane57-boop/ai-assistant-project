from extensions import db
from models import History
from services.openai_service import generate_ai_response


def generate_content(feature, text, user_id=None):
    output = generate_ai_response(feature, text)

    history = History(
        user_id=user_id,
        feature=feature,
        input_text=text,
        output_text=output,
    )
    db.session.add(history)
    db.session.commit()

    return output, history
