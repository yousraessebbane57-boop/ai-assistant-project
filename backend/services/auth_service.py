from werkzeug.security import check_password_hash, generate_password_hash

from extensions import db
from models import User


def _avatar_initials(name):
    parts = [part for part in name.strip().split() if part]
    if not parts:
        return "U"

    return "".join(part[0].upper() for part in parts[:2])


def create_user(name, email, password):
    normalized_email = email.strip().lower()

    if User.query.filter_by(email=normalized_email).first():
        return None, "Un compte existe déjà avec cet e-mail."

    user = User(
        name=name.strip(),
        email=normalized_email,
        password_hash=generate_password_hash(password),
        plan="Free",
        avatar_initials=_avatar_initials(name),
    )

    db.session.add(user)
    db.session.commit()

    return user, None


def authenticate_user(email, password):
    normalized_email = email.strip().lower()
    user = User.query.filter_by(email=normalized_email).first()

    if not user or not user.password_hash:
        return None

    if not check_password_hash(user.password_hash, password):
        return None

    return user
