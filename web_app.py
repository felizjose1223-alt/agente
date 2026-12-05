
import os
import secrets
import uuid
from pathlib import Path

from flask import Flask, request, jsonify, session, send_from_directory
from dotenv import load_dotenv
from google import genai

# Configuración del proyecto
BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = "gemini-3.5-flash-lite"

if not API_KEY:
    raise RuntimeError("No se encontró GEMINI_API_KEY en el archivo .env")

client = genai.Client(api_key=API_KEY)

# Crear aplicación Flask
app = Flask(__name__)

app.secret_key = os.getenv("FLASK_SECRET_KEY") or secrets.token_hex(32)

# Almacenar conversaciones
chats = {}


@app.route("/")
def inicio():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/style.css")
def estilos():
    return send_from_directory(BASE_DIR, "style.css")


@app.route("/script.js")
def javascript():
    return send_from_directory(BASE_DIR, "script.js")


@app.route("/chat", methods=["POST"])
def conversar():
    try:
        datos = request.get_json()

        if not datos:
            return jsonify({"error": "No se recibieron datos"}), 400

        mensaje = datos.get("mensaje", "").strip()

        if not mensaje:
            return jsonify({"error": "El mensaje está vacío"}), 400

        # Identificar la conversación del usuario
        chat_id = session.get("chat_id")

        if not chat_id:
            chat_id = str(uuid.uuid4())
            session["chat_id"] = chat_id

        # Crear una conversación si todavía no existe
        if chat_id not in chats:
            chats[chat_id] = client.chats.create(model=MODEL)

        # Enviar mensaje a Gemini
        respuesta = chats[chat_id].send_message(mensaje)

        return jsonify({
            "respuesta": respuesta.text or "No recibí una respuesta."
        })

    except Exception as error:
        print(f"Error: {error}")

        return jsonify({
            "error": "Ocurrió un problema al comunicarse con Gemini."
        }), 500


if __name__ == "__main__":
    print("Agente Gemini está iniciando...")
    print("Abre http://127.0.0.1:5000 en tu navegador")

    app.run(host="127.0.0.1", port=5000, debug=True)
