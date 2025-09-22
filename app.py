from flask import Flask, render_template, request, jsonify
from generator import generate_password

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/generate', methods = ['POST'])
def generate():
    data = request.json
    length = int(data.get('length', 12))
    use_upper = data.get('use_upper', True)
    use_digits = data.get('use_digits', True)
    use_punct = data.get('use_punct', True)

    password = generate_password(length, use_upper, use_digits, use_punct)
    return jsonify({'password': password})

if __name__ == "__main__":
    app.run(debug = True)