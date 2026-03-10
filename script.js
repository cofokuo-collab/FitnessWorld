// BMI Calculator
function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultBox = document.getElementById('bmiResult');

    if (!height || !weight) {
        resultBox.textContent = '⚠️ Please enter both height and weight!';
        resultBox.style.display = 'block';
        return;
    }

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    let category = '';

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Healthy Weight ✓';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    resultBox.textContent = `Your BMI: ${bmi} - ${category}`;
    resultBox.style.display = 'block';
}

// Quiz Data
const quizzes = [
    {
        question: 'How many minutes of exercise should teens get per day?',
        options: ['30 minutes', '60 minutes', '15 minutes'],
        correct: 1
    },
    {
        question: 'Which food is the best source of protein?',
        options: ['Apple', 'Chicken', 'Bread'],
        correct: 1
    },
    {
        question: 'How much water should you drink daily?',
        options: ['2 glasses', '8-10 glasses', '1 glass'],
        correct: 1
    }
];

let currentQuiz = 0;

function loadQuiz() {
    const quiz = quizzes[currentQuiz];
    const container = document.getElementById('quizContainer');
    
    if (currentQuiz < quizzes.length) {
        let buttonsHTML = '';
        quiz.options.forEach((option, index) => {
            buttonsHTML += `<button class="quiz-btn" onclick="checkAnswer(${index})">
                ${option}
            </button>`;
        });

        container.innerHTML = `
            <div class="quiz-box">
                <p class="quiz-question">Q${currentQuiz + 1}: ${quiz.question}</p>
                <div class="quiz-buttons">
                    ${buttonsHTML}
                </div>
                <div id="quizFeedback"></div>
            </div>
        `;
    } else {
        container.innerHTML = '<div class="quiz-box"><p style="text-align: center; font-size: 1.2rem;">🎉 You completed the quiz! Great job!</p></div>';
    }
}

function checkAnswer(selectedIndex) {
    const quiz = quizzes[currentQuiz];
    const feedback = document.getElementById('quizFeedback');
    
    if (selectedIndex === quiz.correct) {
        feedback.innerHTML = '<div class="result-box">✓ Correct! Well done!</div>';
    } else {
        feedback.innerHTML = '<div class="result-box" style="color: #ef4444; background: rgba(239, 68, 68, 0.1);">✗ Incorrect. Try the next question!</div>';
    }

    currentQuiz++;
    setTimeout(loadQuiz, 1500);
}

// Newsletter
function subscribeNewsletter() {
    const email = document.getElementById('emailInput').value;
    const message = document.getElementById('emailMessage');

    if (!email || !email.includes('@')) {
        message.textContent = '⚠️ Please enter a valid email!';
        return;
    }

    message.textContent = '✓ Thanks for subscribing!';
    message.style.color = 'var(--success)';
    document.getElementById('emailInput').value = '';
}

// Dark Mode
const toggle = document.getElementById('modeToggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    toggle.textContent = '☀️';
}

// Load quiz on page load
document.addEventListener('DOMContentLoaded', () => {
    loadQuiz();
});