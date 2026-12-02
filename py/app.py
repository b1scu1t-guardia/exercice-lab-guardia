from flask import Flask, jsonify, render_template

monSite = Flask(__name__)
 

@monSite.route('/')
def index():
    return render_template('index.html')

@monSite.route('/api/pokemon')
def api_pokemon():
    return jsonify([
        {"prenom": "Lucas", "pokemon_prefere": "Amphinobi"},
        {"prenom": "Lucas", "pokemon_prefere": "Pikachu"}
    ])

if __name__ == "__main__":
    monSite.run(debug=True)