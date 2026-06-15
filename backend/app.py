from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
from dotenv import load_dotenv
import os

# Load .env file
load_dotenv()

# Get API key
api_key = os.getenv("OPENAI_API_KEY")

# Safety check (IMPORTANT)
if not api_key:
    raise ValueError("❌ OPENAI_API_KEY not found. Check your .env file.")

# Flask setup
app = Flask(__name__)
CORS(app)

# OpenAI client
client = OpenAI(api_key=api_key)


@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_message = data.get("message", "")

    if not user_message:
        return jsonify({"reply": "Please send a message!"}), 400

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a helpful AI assistant."},
                {"role": "user", "content": user_message}
            ]
        )

        bot_reply = response.choices[0].message.content

        return jsonify({"reply": bot_reply})

    except Exception as e:
        return jsonify({"reply": f"Error: {str(e)}"}), 500


# Run server
if __name__ == "__main__":
    print("🚀 Server starting on http://127.0.0.1:5000")
    app.run(debug=True)