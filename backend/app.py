import os
from pathlib import Path

from flask import Flask, request
from flask_cors import CORS
from dotenv import load_dotenv
from sqlalchemy import inspect, text

from extensions import db
from routes.auth_routes import auth_blueprint
from routes.ai_routes import ai_blueprint


def _ensure_database_schema(app):
    with app.app_context():
        import models  # noqa: F401

        db.create_all()

        inspector = inspect(db.engine)
        user_columns = {column["name"] for column in inspector.get_columns("users")}

        if "password_hash" not in user_columns:
            db.session.execute(text("ALTER TABLE users ADD COLUMN password_hash VARCHAR(255)"))
            db.session.commit()


def create_app():
    app = Flask(__name__, instance_relative_config=True)
    backend_dir = Path(__file__).resolve().parent
    load_dotenv(backend_dir / ".env")

    openai_api_key = os.getenv("OPENAI_API_KEY", "").strip()
    print("OPENAI_API_KEY found:", bool(openai_api_key), flush=True)
    print(
        "OPENAI_API_KEY first 10:",
        openai_api_key[:10] if openai_api_key else "",
        flush=True,
    )

    database_path = Path(app.instance_path) / "ai_assistant.sqlite3"
    app.config.from_mapping(
        SQLALCHEMY_DATABASE_URI=f"sqlite:///{database_path}",
        SQLALCHEMY_TRACK_MODIFICATIONS=False,
    )

    Path(app.instance_path).mkdir(parents=True, exist_ok=True)

    # Allow the React frontend to call the API from a local dev server.
    CORS(app)

    db.init_app(app)

    app.register_blueprint(auth_blueprint)
    app.register_blueprint(ai_blueprint)

    @app.before_request
    def log_request():
        print(
            f"[Flask] Incoming {request.method} {request.path} "
            f"from Origin={request.headers.get('Origin', '-')}",
            flush=True,
        )

    @app.after_request
    def log_response(response):
        print(
            f"[Flask] Completed {request.method} {request.path} "
            f"with status={response.status_code}",
            flush=True,
        )
        return response

    @app.get("/")
    def health_check():
        return {"status": "ok", "message": "AI Assistant Platform backend is running."}

    _ensure_database_schema(app)

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
