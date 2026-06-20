from datetime import datetime, timezone

from extensions import db


def _utc_now():
    return datetime.now(timezone.utc)


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    plan = db.Column(db.String(50), nullable=False, default="Free")
    avatar_initials = db.Column(db.String(8), nullable=True)
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=_utc_now)

    histories = db.relationship(
        "History",
        back_populates="user",
        cascade="all, delete-orphan",
        lazy=True,
    )

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "plan": self.plan,
            "avatar_initials": self.avatar_initials,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class History(db.Model):
    __tablename__ = "history"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=True, index=True)
    feature = db.Column(db.String(80), nullable=False, index=True)
    input_text = db.Column(db.Text, nullable=False)
    output_text = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=_utc_now)

    user = db.relationship("User", back_populates="histories")

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "feature": self.feature,
            "input_text": self.input_text,
            "output_text": self.output_text,
            "generated_output": self.output_text,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
