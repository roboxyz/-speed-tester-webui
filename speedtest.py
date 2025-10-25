from flask import Flask, render_template, request, jsonify
import random
from flask_cors import CORS 

app = Flask(__name__)
CORS(app)



@app.route('/')
def index():
    return render_template('Untitled-1.html')

@app.route('/select_mode', methods=['POST'])
def handle_team():
    try:
        data = request.get_json(force=True)
        team_id = data.get('team_id')
        print(f"Player selected Team {team_id}")
        texts = [
        "rain faith and of cheap harsh piece father scheme tile pour black four their ritual itself an always last crack develop spread light is an resist were surface in in call rock girl guess road island in is were in nearly since correct up it's sure were it's vast elite",
        "The quick brown fox jumps over the lazy dog and runs away fast into the forest before the hunter could see it",
        "Typing tests are fun and help improve your accuracy speed and focus while using a computer keyboard"
        ]

        textsh = [
        "anna kunna ennu kelichu mona akela"
        ]
        if team_id == 1 :
            rendom = random.choice(texts)
        else:
            rendom = random.choice(textsh)

        return jsonify({
            "status": "success",
            "message": f"mode {team_id} selected successfully!",
            "value": rendom
        })
    except Exception as e:
        print("Error in /select_mode:", e)
        return jsonify({"status": "error", "message": str(e)}), 500


# @app.route('/get_text')
# def get_text():
#      if team_id ==1 :
#        return jsonify(random.choice(texts))
#      else :
#         return jsonify(random.choice(textsh))


if __name__ == '__main__':
    app.run(debug=True)
