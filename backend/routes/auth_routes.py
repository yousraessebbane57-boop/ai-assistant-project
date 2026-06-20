from flask import Blueprint, jsonify, request

from services.auth_service import authenticate_user, create_user

auth_blueprint = Blueprint("auth", __name__)


def _json_payload():
    return request.get_json(silent=True) or {}


@auth_blueprint.post("/register")
def register():
    payload = _json_payload()
    name = (payload.get("username") or payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip()
    password = payload.get("password") or ""
    confirm_password = payload.get("confirmPassword") or payload.get("confirm_password") or ""

    if not name or not email or not password or not confirm_password:
        return jsonify({"error": "Tous les champs sont obligatoires."}), 400

    if password != confirm_password:
        return jsonify({"error": "Les mots de passe ne correspondent pas."}), 400

    if len(password) < 6:
        return jsonify({"error": "Le mot de passe doit contenir au moins 6 caractères."}), 400

    user, error = create_user(name=name, email=email, password=password)

    if error:
        return jsonify({"error": error}), 409

    return jsonify({"message": "Compte créé avec succès.", "user": user.to_dict()}), 201


@auth_blueprint.post("/login")
def login():
    payload = _json_payload()
    email = (payload.get("email") or "").strip()
    password = payload.get("password") or ""

    if not email or not password:
        return jsonify({"error": "L'e-mail et le mot de passe sont obligatoires."}), 400

    user = authenticate_user(email=email, password=password)

    if not user:
        return jsonify({"error": "Identifiants incorrects."}), 401

    return jsonify({"message": "Connexion réussie.", "user": user.to_dict()})
