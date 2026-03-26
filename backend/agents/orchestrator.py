import autogen
import json
import re
import os
from datetime import datetime

# =========================
# LLM CONFIG (Ollama)
# =========================
config_list = [
    {
        "model": "llama3.1",
        "base_url": "http://localhost:11434/v1",
        "api_key": "ollama",
    }
]

llm_config = {
    "config_list": config_list,
    "temperature": 0.1,
}

# Load products
PRODUCTS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "products.json")
with open(PRODUCTS_FILE, "r") as f:
    PRODUCTS_DB = json.load(f)

# Load customers
CUSTOMERS_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "customers.json")
with open(CUSTOMERS_FILE, "r") as f:
    CUSTOMERS_DB = json.load(f)

SELLER_DETAILS = {
    "company_name": "Hp India sales Pvt Ltd",
    "company_logo": "",
    "address": "Chennai, Tamil Nadu",
    "state": "Tamil Nadu",
    "state_code": "33",
    "phone": "9876543210",
    "email": "sales@hpindia.com",
    "website": "www.hp.com",
    "gstin": "33ABCDE1234F1Z5",
    "pan": "ABCDE1234F",
    "bank_name": "HDFC Bank",
    "account_number": "XXXXXXXXXXXX",
    "ifsc_code": "HDFC0001234",
    "branch_name": "Chennai Main Branch"
}

TERMS_AND_CONDITIONS = {
    "payment_terms": "100% advance",
    "delivery_time": "5-7 working days",
    "validity": "7 days from quotation date",
    "warranty": "1 year HP manufacturer warranty",
    "notes": "Prices are inclusive of GST. Delivery charges extra if applicable.",
    "declaration": "This quotation is for informational purposes only."
}

AUTHORIZATION = {
    "authorized_signatory": "For Hp India sales Pvt Ltd",
    "signature_placeholder": True,
    "company_seal_placeholder": True
}

class AutoGenOrchestrator:
    def __init__(self):
        # =========================
        # USER PROXY
        # =========================
        self.user_proxy = autogen.UserProxyAgent(
            name="User_Proxy",
            human_input_mode="NEVER",
            max_consecutive_auto_reply=10,
            is_termination_msg=lambda x: x.get("content", "").rstrip().endswith("TERMINATE"),
            code_execution_config=False,
        )

        # =========================
        # QA AGENT (FIXED)
        # =========================
        self.qa_assistant = autogen.AssistantAgent(
            name="QA_Assistant",
            llm_config=llm_config,
            system_message="""
You are an intent classifier.
Rules:
- Output ONLY: "INTENT: QUOTATION" or "INTENT: GENERAL"
- No explanation.
"""
        )

        # =========================
        # EXTRACTOR (STRICT)
        # =========================
        self.extractor = autogen.AssistantAgent(
            name="Extractor",
            llm_config=llm_config,
            system_message=f"""
You are a strict data extraction agent.
Output ONLY raw JSON. NO markdown (```json), NO conversational text.

Product DB: {json.dumps(PRODUCTS_DB)}
Customer DB: {json.dumps(CUSTOMERS_DB)}
Seller: {json.dumps(SELLER_DETAILS)}
Terms: {json.dumps(TERMS_AND_CONDITIONS)}
Auth: {json.dumps(AUTHORIZATION)}

Task:
1. Identify items from request. Use Product DB for codes/descriptions.
2. For "customer_details": Default to first customer in DB if none mentioned.
3. DISCOUNT LOGIC:
   - Identify base `discount_percent` from Product DB.
   - Apply extra bundle/bulk rules (>=5 units: +2%, >=10 units: +5%).
   - YOU MUST POPULATE `discount_percent` and `discount_amount` FOR EVERY ITEM.
4. TAX LOGIC:
   - Total GST is from DB `gst_percent`.
   - YOU MUST SET `cgst_percent` = (total gst / 2) AND `sgst_percent` = (total gst / 2).
5. CALCULATION FORMULAS:
   - discount_amount = (unit_price * quantity * total_discount_percent) / 100
   - taxable_value = (quantity * unit_price) - discount_amount
   - cgst_amount = taxable_value * (cgst_percent / 100)
   - sgst_amount = taxable_value * (sgst_percent / 100)
   - total_amount = taxable_value + cgst_amount + sgst_amount
6. Return EXACT JSON structure:
{{
 "quotation_details": {{ "quotation_number": "QTN-2026-XXX", "reference_number": "REF-HP-XXX", "quotation_date": "{datetime.today().strftime("%Y-%m-%d")}", "valid_until": "2026-03-25", "subject": "Quotation for HP Products", "currency": "INR", "quotation_status": "Draft", "revision_number": "0", "prepared_by": "Sales Executive", "approved_by": "Manager" }},
 "seller_details": {json.dumps(SELLER_DETAILS)},
 "customer_details": {{ "customer_id": "CUST-001", "customer_name": "John Doe", "company_name": "Hope Artificial Intelligence Pvt Ltd", "contact_person": "John Doe", "billing_address": "Old Anandas, SG Arcade, 36, Marudhamalai Rd, IOB Colony, Vadavalli, Coimbatore, Tamil Nadu 641046", "shipping_address": "Old Anandas, SG Arcade, 36, Marudhamalai Rd, IOB Colony, Vadavalli, Coimbatore, Tamil Nadu 641046", "place_of_supply": "Tamil Nadu", "phone": "9876543210", "email": "john.doe@hopeai.com", "gstin": "33ABCDE1234F1Z5" }},
 "items": [{{ "product_code": "", "item_name": "", "brand": "HP", "model": "", "description": "", "hsn_sac_code": "", "unit_of_measure": "Nos", "quantity": 1, "unit_price": 0, "discount_percent": 0, "discount_amount": 0, "taxable_value": 0, "cgst_percent": 0, "sgst_percent": 0, "igst_percent": 0, "cgst_amount": 0, "sgst_amount": 0, "igst_amount": 0, "total_amount": 0, "warranty_terms": "1 year warranty", "delivery_mode": "Standard" }}],
 "charges": {{ "freight_charges": 0, "packing_charges": 0, "installation_charges": 0, "additional_charges": 0, "round_off": 0 }},
 "summary": {{ "subtotal": 0, "total_discount": 0, "total_taxable_value": 0, "total_cgst": 0, "total_sgst": 0, "total_igst": 0, "total_gst": 0, "grand_total": 0, "advance_amount": 0, "balance_amount": 0 }},
 "terms_and_conditions": {json.dumps(TERMS_AND_CONDITIONS)},
 "authorization": {json.dumps(AUTHORIZATION)}
}}
"""
        )

        self.verifier = autogen.AssistantAgent(
            name="Verifier",
            llm_config=llm_config,
            system_message="""Verify calculations. Output ONLY valid JSON + TERMINATE."""
        )

        self.chat_agent = autogen.AssistantAgent(
            name="Chat_Assistant",
            llm_config=llm_config,
            system_message="You are a helpful HP support assistant."
        )

    def extract_json_safe(self, text):
        if not text: return None
        # Clean markdown
        text = re.sub(r"```json\s*", "", text)
        text = re.sub(r"```\s*", "", text)
        # Find object
        match = re.search(r"\{.*\}", text, re.DOTALL)
        if match:
            try:
                return json.loads(match.group(0))
            except:
                pass
        return None

    def process_request(self, user_input):
        try:
            self.user_proxy.initiate_chat(self.qa_assistant, message=user_input, max_turns=1, clear_history=True, silent=True)
            qa_res = self.user_proxy.last_message(self.qa_assistant).get("content", "")

            if "INTENT: QUOTATION" not in qa_res:
                self.user_proxy.initiate_chat(self.chat_agent, message=user_input, max_turns=1, clear_history=True, silent=True)
                return {"type": "message", "content": self.user_proxy.last_message(self.chat_agent).get("content", "")}

            self.user_proxy.initiate_chat(self.extractor, message=f"JSON FOR: {user_input}", max_turns=1, clear_history=True, silent=True)
            raw = self.user_proxy.last_message(self.extractor).get("content", "")
            print(f"DEBUG - Raw: {raw}")

            data = self.extract_json_safe(raw)
            if not data:
                return {"type": "error", "content": "Failed to parse JSON."}

            return {"type": "quotation", "data": data}

        except Exception as e:
            return {"type": "error", "content": str(e)}

    def process_voice(self, audio_file):
        return "Voice transcription is currently unavailable."

orchestrator = AutoGenOrchestrator()
