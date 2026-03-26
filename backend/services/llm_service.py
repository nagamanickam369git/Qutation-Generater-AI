import json
import os
from agents.orchestrator import orchestrator
from datetime import datetime

today_date = datetime.today().strftime("%Y-%m-%d")

def transcribe_voice(audio_file):
    """
    Hands off audio data to the Multi-Agent system for STT conversion.
    """
    transcribed_text = orchestrator.process_voice(audio_file)
    return transcribed_text

def extract_quotation_details(user_input):
    """
    Uses the Multi-Agent Orchestrator to process requests.
    Handles both general QA and Quotation Extraction.
    """
    result = orchestrator.process_request(user_input)
    return result

def format_quotation_json(agent_result):
    """
    If the agent result is a quotation, returns the data which is already formatted as a full quotation.
    If it's a message, returns it as a plain response.
    """
    if agent_result["type"] == "message":
        return {"response": agent_result["content"], "is_quotation": False}
    
    if agent_result["type"] == "error":
        return {"error": agent_result["content"], "is_quotation": False}

    # The agent now returns the full quotation structure in "data"
    final_json = agent_result["data"]
    final_json["is_quotation"] = True
    
    return final_json
