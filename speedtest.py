from flask import Flask, render_template, jsonify
import random

app = Flask(__name__)

texts = [
    "rain faith and of cheap harsh piece father scheme tile pour black four their ritual itself an always last crack develop spread light is an resist were surface in in call rock girl guess road island in is were in nearly since correct up it's sure were it's vast elite",
    "The quick brown fox jumps over the lazy dog and runs away fast into the forest before the hunter could see it",
    "Typing tests are fun and help improve your accuracy speed and focus while using a computer keyboard"
]

@app.route('/')
def index():
    return render_template('Untitled-1.html')
@app.route('/get_text')
def get_text():
    return jsonify(random.choice(texts))

if __name__ == "__main__":
    app.run(debug=True)
