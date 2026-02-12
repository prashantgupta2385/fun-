from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class TechRomanticLine(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    line = db.Column(db.String(500), nullable=False)
    confidence = db.Column(db.Float, default=99.98)

class MLShayari(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    shayari = db.Column(db.String(500), nullable=False)

class FineTuneResponse(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    question_id = db.Column(db.String(100), nullable=False)
    response = db.Column(db.Text, nullable=False)
    timestamp = db.Column(db.DateTime, server_default=db.func.now())

class GameScore(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    score = db.Column(db.Integer, nullable=False)
    timestamp = db.Column(db.DateTime, server_default=db.func.now())
