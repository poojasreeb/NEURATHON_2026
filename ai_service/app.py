from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pickle
import os

app = Flask(__name__)
CORS(app)

# More comprehensive training data
data = [
    # Fraudulent
    ("Win $1000 cash now, urgent payment required", 1),
    ("Guaranteed job after paying 5000 rupees fee", 1),
    ("WhatsApp us for immediate job offer, no interview", 1),
    ("Direct hiring for Amazon, pay security deposit for laptop", 1),
    ("Work from home, earn 50k daily, pay 500 for registration", 1),
    ("Urgent requirement in MNC, send money to HR for verification", 1),
    ("Congratulations! You are selected. Pay processing fee now.", 1),
    ("Executive role at Google, pay 2000 for training certificate", 1),
    
    # Genuine
    ("Software Engineer role at Google, apply on official portal", 0),
    ("Internship at Microsoft, requires Python knowledge and SQL", 0),
    ("Data Analyst position, competitive salary and health insurance", 0),
    ("Junior Developer vacancy at TCS, walk-in interview on Monday", 0),
    ("Full stack developer needed for a startup, 5 years experience", 0),
    ("Product Manager role at Swiggy, Bangalore location", 0),
    ("Hiring for React Developer, send resume to hr@company.com", 0),
    ("Mechanical Engineer trainee program at Tata Motors", 0)
]

texts, labels = zip(*data)

# Improved Model Training
vectorizer = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
X = vectorizer.fit_transform(texts)
model = LogisticRegression(C=1.0)
model.fit(X, labels)

# Expanded Keywords
FRAUD_KEYWORDS = {
    "high_risk": ["fee", "payment", "money", "deposit", "security", "registration", "pay", "training"],
    "med_risk": ["urgent", "whatsapp", "guaranteed", "daily", "immediate", "selected"],
    "scam_patterns": ["win cash", "deposit for laptop", "registration fee", "processing fee", "paid training"]
}

def calculate_fraud_score(text):
    text_lower = text.lower()
    
    # 1. ML Probability
    X_input = vectorizer.transform([text])
    ml_prob = model.predict_proba(X_input)[0][1]
    
    # 2. Keyword Heat Map
    high_risk_count = sum(2 for kw in FRAUD_KEYWORDS["high_risk"] if kw in text_lower)
    med_risk_count = sum(1 for kw in FRAUD_KEYWORDS["med_risk"] if kw in text_lower)
    pattern_matches = sum(3 for p in FRAUD_KEYWORDS["scam_patterns"] if p in text_lower)
    
    keyword_score = min((high_risk_count + med_risk_count + pattern_matches) / 10.0, 1.0)
    
    # 3. Dynamic Combination
    # If ML is very sure, weigh it more. If uncertain, rely on keywords.
    if ml_prob > 0.8 or ml_prob < 0.2:
        final_score = (ml_prob * 0.8) + (keyword_score * 0.2)
    else:
        final_score = (ml_prob * 0.4) + (keyword_score * 0.6)
    
    return min(max(final_score, 0), 1)

@app.route('/detect', methods=['POST'])
def detect_fraud():
    data = request.get_json()
    if not data or 'text' not in data:
        return jsonify({"error": "No text provided"}), 400
    
    text = data['text']
    score = calculate_fraud_score(text)
    
    is_fake = score > 0.65
    
    explanation = "Safe. No high-risk fraud signals detected."
    if score > 0.65:
        explanation = "High Probability of Fraud. This message matches known scam patterns involving payments or unverified urgency."
    elif score > 0.4:
        explanation = "Suspicious. Contains some keywords often used in recruitment scams. Exercise caution."
    
    # Add specific reasons
    reasons = []
    text_low = text.lower()
    if any(kw in text_low for kw in FRAUD_KEYWORDS["high_risk"]):
        reasons.append("Requests for payment or deposits")
    if any(kw in text_low for kw in FRAUD_KEYWORDS["med_risk"]):
        reasons.append("Spam-like urgency or unverified platforms (WhatsApp)")
    
    return jsonify({
        "fraud_score": float(round(score, 4)),
        "is_fake": bool(is_fake),
        "explanation": explanation,
        "detail_reasons": reasons
    })

if __name__ == '__main__':
    app.run(port=5001, debug=True)
