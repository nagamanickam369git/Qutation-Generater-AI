from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from services import llm_service
import json

app = Flask(__name__)
CORS(app)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "message": "Backend is running on port 5000"})

@app.route('/api/products', methods=['GET'])
def get_products():
    try:
        products_path = os.path.join(os.path.dirname(__file__), 'data', 'products.json')
        with open(products_path, 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/extract', methods=['POST'])
def extract_quotation():
    data = request.json
    user_input = data.get('text', '')
    
    if not user_input:
        return jsonify({"error": "No input text provided"}), 400
    
    try:
        # Agent-based extraction and verification
        print("user_input ====",user_input)
        agent_result = llm_service.extract_quotation_details(user_input)
        print("agent_result =========", agent_result)
        
        # Formatting and calculation
        final_response = llm_service.format_quotation_json(agent_result)
        
        return jsonify(final_response)
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/voice', methods=['POST'])
def handle_voice():
    """
    Accepts an audio file and hands it off to the Voice Agent.
    """
    if 'file' not in request.files:
        return jsonify({"error": "No audio file provided"}), 400
    
    audio_file = request.files['file']
    
    try:
        # Hand off to the Voice Agent via service
        transcribed_text = llm_service.transcribe_voice(audio_file)
        
        return jsonify({
            "status": "success",
            "transcription": transcribed_text
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5060, debug=True)
