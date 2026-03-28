let currentQuestions = [];

// 🔹 Generate Quiz
function generateQuiz() {
    const text = document.getElementById("inputText").value.trim();

    if (!text) {
        alert("Please enter some text first!");
        return;
    }

    fetch('/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: text })
    })
    .then(res => res.json())
    .then(data => {
        currentQuestions = data;
        displayQuestions(data);
        document.getElementById("result").innerText = ""; // clear old result
    })
    .catch(err => {
        console.error("Error:", err);
        alert("Something went wrong!");
    });
}


// 🔹 Display Questions (FIXED ALIGNMENT)
function displayQuestions(questions) {
    const container = document.getElementById("quizContainer");
    container.innerHTML = "";

    questions.forEach((q, index) => {
        let optionsHTML = "";

        q.options.forEach((opt, i) => {
            optionsHTML += `
                <div class="option">
                    <input type="radio" 
                           name="q${index}" 
                           value="${opt}" 
                           id="q${index}_${i}">
                    <label for="q${index}_${i}">${opt}</label>
                </div>
            `;
        });

        container.innerHTML += `
            <div class="question">
                <p><b>Q${index + 1}:</b> ${q.question}</p>
                ${optionsHTML}
            </div>
        `;
    });

    document.getElementById("submitBtn").style.display = "block";
}


// 🔹 Submit Quiz
function submitQuiz() {
    let score = 0;

    currentQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);

        if (selected && selected.value === q.correct_answer) {
            score++;
        }
    });

    const resultText = `Score: ${score} / ${currentQuestions.length}`;
    document.getElementById("result").innerText = resultText;
}