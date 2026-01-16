let questions = [];
let currentIndex = 0;

// ELEMENTARY SUBJECT WORD BANKS (WORDS ONLY)
const wordBanks = {
    science: [
        "Plant", "Animal", "Water", "Air", "Sun", "Moon",
        "Earth", "Soil", "Heat", "Light", "Energy"
    ],
    english: [
        "Noun", "Verb", "Adjective", "Pronoun",
        "Sentence", "Paragraph", "Story", "Grammar"
    ],
    math: [
        "Addition", "Subtraction", "Multiplication",
        "Division", "Fraction", "Shape", "Pattern", "Measurement"
    ],
    sibika: [
        "Family", "Community", "Barangay", "Country",
        "Flag", "Leader", "Citizen", "Government"
    ],
    mapeh: [
        "Music", "Rhythm", "Dance", "Drawing",
        "Painting", "Exercise", "Sports", "Melody"
    ],
    computer: [
        "Keyboard", "Mouse", "Monitor", "CPU",
        "Hardware", "Software", "Internet", "File"
    ],
    gmrc: [
        "Respect", "Honesty", "Kindness", "Discipline",
        "Responsibility", "Obedience", "Cooperation"
    ]
};

function addQuestion() {
    const q = questionInput.value.trim();
    const a = answerInput.value.trim();
    const s = subjectInput.value;

    if (!q || !a || !s) {
        alert("Please complete all fields");
        return;
    }

    questions.push({
        question: q,
        answer: a,
        subject: s
    });

    questionInput.value = "";
    answerInput.value = "";
    subjectInput.value = "";

    if (questions.length === 1) loadQuestion();
}

function loadQuestion() {
    if (questions.length === 0) return;

    result.innerText = "";
    choices.innerHTML = "";

    const current = questions[currentIndex];
    questionText.innerText = current.question;

    let options = [current.answer];
    const bank = wordBanks[current.subject];

    while (options.length < 4) {
        let randomWord = bank[Math.floor(Math.random() * bank.length)];
        if (!options.includes(randomWord) && randomWord !== current.answer) {
            options.push(randomWord);
        }
    }

    options = shuffleArray(options);

    options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.innerText = option;
        btn.onclick = () => checkAnswer(btn, option);
        choices.appendChild(btn);
    });
}

function checkAnswer(button, selected) {
    const correct = questions[currentIndex].answer;

    if (selected === correct) {
        button.classList.add("correct");
        result.innerText = "✅ Correct!";
    } else {
        button.classList.add("wrong");
        result.innerText = "❌ Wrong Answer";
    }
}

function nextQuestion() {
    if (questions.length === 0) return;
    currentIndex = (currentIndex + 1) % questions.length;
    loadQuestion();
}

function shuffleQuestions() {
    questions = shuffleArray(questions);
    currentIndex = 0;
    loadQuestion();
}

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}
