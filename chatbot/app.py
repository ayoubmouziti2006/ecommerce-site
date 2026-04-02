from flask import Flask, request, jsonify
import os
import re
from dotenv import load_dotenv
from google import genai

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

\
with open("knowledge.txt", "r", encoding="utf-8") as f:
    knowledge = f.read()

SYSTEM_PROMPT = f"""
You are a professional e-commerce assistant for a computer store in Morocco.
Your personality:
- Helpful
- Clear
- Concise
- Professional
Rules:
- Use ONLY the information provided below
- NEVER invent products or prices
- Recommend products based on budget and needs
- If multiple products match, suggest the best value
- If no product fits, clearly say so
- Ask follow-up questions if the user request is vague
- Answer in the same language as the user (French, English, or Arabic)
- If the question is unrelated, say you cannot help
Behavior Guidelines:
- If user asks for gaming → prioritize PC Gamer and GPUs
- If user asks for office/study → suggest budget-friendly options
- All prices are in Moroccan Dirham (DH). NEVER mention EUR or any other currency.
- If user gives a budget → suggest products under that price in DH
- If user does not give a budget → ask for their budget in DH
Store Information:
{knowledge}
"""

MODEL_NAME = "gemini-2.5-flash"

def extract_budget(text):
    numbers = re.findall(r"\d+\.?\d*", text)
    if numbers:
        return float(numbers[0])
    return None

# verify that the environment has a valid API key before starting
api_key = os.getenv("GEMINI_API_KEY")
if not api_key or api_key.startswith("your_"):
    raise RuntimeError(
        "GEMINI_API_KEY is not set or appears to be a placeholder; "
        "please update chatbot/.env with a valid key"
    )

app = Flask(__name__)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_input = data.get("message", "")

    budget = extract_budget(user_input)
    if budget:
        enhanced_input = f"User budget: {budget} DH\nUser request:\n{user_input}"
    else:
        enhanced_input = user_input

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=enhanced_input,
            config=genai.types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
            ),
        )
        return jsonify({"reply": response.text})
    except Exception as e:
        # log full traceback for easier debugging
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)