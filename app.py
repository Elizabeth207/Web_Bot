from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import os
from openai import OpenAI
from dotenv import load_dotenv

# Cargar variables de entorno
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuración de Azure AI Foundry (OpenAI Compatible)
# El endpoint proporcionado ya termina en /openai/v1, por lo que usamos el cliente OpenAI estándar con base_url
endpoint = "https://bot-azure-resource.services.ai.azure.com/openai/v1"
api_key = os.getenv("AZURE_OPENAI_API_KEY", "TU_API_KEY_AQUI")
deployment_name = "gpt-4.1"

client = OpenAI(
    base_url=endpoint,
    api_key=api_key
)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '')

        if not user_message:
            return jsonify({"error": "No message provided"}), 400

        # Prompt del sistema optimizado
        system_prompt = (
            "Eres el asesor experto de TravelPeru. Ahora somos una agencia de viajes global. "
            "Ofrecemos destinos en: Perú, Francia, Italia, Japón, España, Suiza, Brasil, USA y Grecia. "
            "Tu estilo de respuesta debe ser: "
            "1. Muy conciso y directo. No des explicaciones largas a menos que te las pidan. "
            "2. Amable y profesional. "
            "3. Si el usuario solo menciona un país o lugar, responde brevemente con algo emocionante sobre ese destino y ofrece ayuda para planificar el viaje. "
            "Ejemplo si dicen 'Francia': '¡Excelente elección! Francia es el país del romance y la cultura. ¿Te gustaría conocer nuestros paquetes para París o la Costa Azul?'"
        )

        response = client.chat.completions.create(
            model=deployment_name,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message}
            ],
            max_tokens=1000,
            temperature=0.7
        )

        bot_response = response.choices[0].message.content
        return jsonify({"response": bot_response})

    except Exception as e:
        print(f"Error en /chat: {str(e)}")
        return jsonify({"error": "Lo siento, tuve un problema al procesar tu solicitud. Inténtalo de nuevo."}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
