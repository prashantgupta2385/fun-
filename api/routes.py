from flask import Blueprint, jsonify, request
from database.models import db, TechRomanticLine, MLShayari, FineTuneResponse, GameScore
import random

api_bp = Blueprint('api', __name__)

@api_bp.route('/get-line')
def get_line():
    lines = TechRomanticLine.query.all()
    if not lines:
        return jsonify({"line": "Our love is the global optimum.", "confidence": 99.99})
    line_obj = random.choice(lines)
    return jsonify({"line": line_obj.line, "confidence": line_obj.confidence})

@api_bp.route('/get-shayari')
def get_shayari():
    shayaris = MLShayari.query.all()
    if not shayaris:
        return jsonify({"shayari": "Dil ka model tumpe hi converge hota hai."})
    return jsonify({"shayari": random.choice(shayaris).shayari})

@api_bp.route('/tease')
def tease():
    teases = [
        "Aww, you're the sweetest, babes! I love you so much. ❤️",
        "Analysis complete: You're officially the most precious person in the world. 🥰",
        "I'm just a computer but even I can see how much he loves you, babes. 💍",
        "You're blushing right now, aren't you? You look so cute! ✨",
        "My heart (and his) just skipped a beat reading that. 💖",
        "you are my bhatura i am your chole"
    ]
    return jsonify({"tease": random.choice(teases)})

@api_bp.route('/submit-response', methods=['POST'])
def submit_response():
    data = request.json
    resp = FineTuneResponse(question_id=data.get('id'), response=data.get('response'))
    db.session.add(resp)
    db.session.commit()
    return jsonify({"status": "success"})

@api_bp.route('/game-score', methods=['POST'])
def log_game_score():
    data = request.json
    score = GameScore(score=data.get('score'))
    db.session.add(score)
    db.session.commit()
    return jsonify({"status": "success"})

@api_bp.route('/get-memories')
def get_memories():
    resps = FineTuneResponse.query.order_by(FineTuneResponse.timestamp.desc()).all()
    results = []
    for r in resps:
        results.append({
            "id": r.question_id,
            "response": r.response,
            "time": r.timestamp.strftime("%Y-%m-%d %H:%M")
        })
    return jsonify(results)
