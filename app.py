from flask import Flask, render_template
from database.models import db, TechRomanticLine, MLShayari
from api.routes import api_bp
import os

def create_app():
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///love_os.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)
    app.register_blueprint(api_bp, url_prefix='/api')

    @app.route('/')
    def index():
        return render_template('index.html')

    with app.app_context():
        db.create_all()
        seed_db()

    return app

def seed_db():
    if TechRomanticLine.query.first():
        TechRomanticLine.query.delete()
        MLShayari.query.delete()

    lines = [
        "I love you so much, babes! ❤️",
        "You are my whole world. ✨",
        "Every single day, I fall for you even more. 🥰",
        "You're the most beautiful person I've ever met. 🌹",
        "I promise to always keep you happy, babes. 💍",
        "You make my life complete in every way possible. ☀️",
        "I can't imagine a single second without you. 💖",
        "You're my princess, today and forever. 👑",
        "Spending time with you is my favorite thing to do. 🌈",
        "You're the best thing that ever happened to me, babes. 😊",
    ]
    
    shayaris = [
        "Main aur meri tanhai, aksar ye baatein karte hain... ke tum hoti toh kaisa hota. ❤️",
        "Tujhe kitna chahne lage hum... ab toh khud se zyada tum par bharosa hai. 🌹",
        "Tum mere liye wo tohfa ho jo upar wale ne bade fursat se banaya hai. 🥰",
        "Aapki muskurahat hi meri khushi ka raaz hai, babes. ✨",
        "Meri har dua mein bas tera hi naam hota hai. 💖",
    ]

    for line in lines:
        db.session.add(TechRomanticLine(line=line))
    for s in shayaris:
        db.session.add(MLShayari(shayari=s))
    
    db.session.commit()

app = create_app()

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(debug=True, host='0.0.0.0', port=port)
