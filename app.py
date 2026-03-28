from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# 🧠 Question Generator Logic
import random

def generate_questions(text):
    sentences = [s.strip() for s in text.split('.') if s.strip()]
    questions = []

    all_sentences = sentences.copy()

    for i, sentence in enumerate(sentences[:10]):
        correct = sentence

        # create wrong options from other sentences
        wrong_options = random.sample(all_sentences, min(3, len(all_sentences)))
        if correct in wrong_options:
            wrong_options.remove(correct)

        options = wrong_options[:3] + [correct]
        random.shuffle(options)

        questions.append({
            "id": i,
            "question": f"Which statement is correct?",
            "options": options,
            "correct_answer": correct
        })

    return questions

@app.route('/')
def home():
    return render_template("index.html")


@app.route('/generate', methods=['POST'])
def generate():
    data = request.json
    text = data.get("text")

    questions = generate_questions(text)

    return jsonify(questions)


@app.route('/submit', methods=['POST'])
def submit():
    data = request.json
    questions = data.get("questions")

    score = 0

    for q in questions:
        if q["user_answer"].strip().lower() == q["answer"].strip().lower():
            score += 1

    return jsonify({
        "score": score,
        "total": len(questions)
    })


if __name__ == '__main__':
    app.run(debug=True)