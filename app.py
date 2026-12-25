
"""Profile Card Generator - Flask backend."""

import os
from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500

app = Flask(__name__)


@app.get("/")
def home():
    return app.send_static_file("index.html")


def validate(data):
    """Validate and clean profile information."""

    if not isinstance(data, dict):
        return None, {
            "form": "Send the profile as a JSON object."
        }

    errors = {}
    profile = {}

    # Validate name, bio and image URL
    limits = {
        "name": MAX_NAME,
        "bio": MAX_BIO,
        "image_url": MAX_URL
    }

    for field, max_length in limits.items():

        value = data.get(field)

        if not isinstance(value, str):
            errors[field] = f"{field.replace('_', ' ').title()} must be text."
            continue

        value = value.strip()

        if not value:
            errors[field] = f"{field.replace('_', ' ').title()} is required."
            continue

        if len(value) > max_length:
            errors[field] = (
                f"{field.replace('_', ' ').title()} "
                f"cannot exceed {max_length} characters."
            )
            continue

        if field == "image_url" and not value.startswith("https://"):
            errors[field] = "Use an https:// address."
            continue

        profile[field] = value

    return profile, errors


@app.post("/profile")
def create_profile():

    profile, errors = validate(
        request.get_json(silent=True)
    )

    if errors:
        return jsonify({"errors": errors}), 400

    return jsonify(profile), 200


if __name__ == "__main__":
    app.run(
        debug=True,
        port=int(os.environ.get("PORT", "5000"))
    )
