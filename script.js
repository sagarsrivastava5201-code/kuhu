
// ==========================================
// RAKSHA BANDHAN QUIZ - FOR KUHU ❤️
// ==========================================

const questions = [

    {
        question: "Kuhu ghar mein kya hai? 🥰",
        answers: [
            "Sabse chhoti behen 👧🏻",
            "Badi behen 👩🏻",
            "Bhaiya 😎",
            "Mummy ❤️"
        ],
        correct: 0
    },

    {
        question: "Kuhu ka favourite kaam kya ho sakta hai? 😜",
        answers: [
            "Bhaiya ko pareshan karna 😂",
            "Homework karna 📚",
            "Gym jaana 🏋️",
            "Office jaana 💼"
        ],
        correct: 0
    },

    {
        question: "Raksha Bandhan par behen bhai ki kalai par kya baandhti hai? 🎀",
        answers: [
            "Rakhi ❤️",
            "Watch ⌚",
            "Bracelet 💎",
            "Tie 👔"
        ],
        correct: 0
    },

    {
        question: "Raksha Bandhan kis bond ko celebrate karta hai? ❤️",
        answers: [
            "Bhai-Behen ka bond",
            "Teacher-Student",
            "Doctor-Patient",
            "Boss-Employee"
        ],
        correct: 0
    },

    {
        question: "Kuhu agar bhaiya se chocolate maange aur bhaiya mana kar de toh? 😂",
        answers: [
            "Kuhu chup ho jayegi 😇",
            "Kuhu fir se maangegi 😜",
            "Kuhu padhai karegi 📚",
            "Kuhu so jayegi 😴"
        ],
        correct: 1
    },

    {
        question: "Bhaiya aur Kuhu ki fights kitni hoti hain? 😂",
        answers: [
            "Kabhi nahi 😇",
            "Kabhi-kabhi",
            "Bahut zyada 😂",
            "Count hi nahi kiya ja sakta 🤣"
        ],
        correct: 3
    },

    {
        question: "Fight ke baad sabse pehle kaun baat karta hai? 😏",
        answers: [
            "Bhaiya",
            "Kuhu",
            "Mummy 😂",
            "Koi nahi"
        ],
        correct: 2
    },

    {
        question: "Bhai-behen ki fight ke baad usually kya hota hai? ❤️",
        answers: [
            "Dosti wapas ho jaati hai",
            "Ghar chhod dete hain 😂",
            "Police aa jaati hai 🚓",
            "School band ho jaata hai"
        ],
        correct: 0
    },

    {
        question: "Kuhu bhaiya ki kya ho sakti hai? 😎",
        answers: [
            "Partner in crime 😈",
            "Teacher",
            "Boss",
            "Driver"
        ],
        correct: 0
    },

    {
        question: "Bhaiya Kuhu ko sabse zyada kya bol sakte hain? 😂",
        answers: [
            "Meri chhoti behen ❤️",
            "Madam ji",
            "Sir",
            "Boss Baby"
        ],
        correct: 0
    },

    {
        question: "Rakhi ke saath generally kya diya jaata hai? 🎁",
        answers: [
            "Gift",
            "Homework",
            "Bill",
            "Warning letter 😂"
        ],
        correct: 0
    },

    {
        question: "Kuhu ghar mein sabse chhoti hone ki wajah se kya mil sakta hai? 🥰",
        answers: [
            "Extra pyaar ❤️",
            "Extra daant 😂",
            "Dono 😜",
            "Kuch bhi nahi"
        ],
        correct: 2
    },

    {
        question: "Bhaiya ki secret baatein Kuhu ko pata hoti hain? 🤫",
        answers: [
            "Bilkul nahi",
            "Thodi bahut 😏",
            "Sab kuch 😂",
            "Kuhu ko kuch yaad nahi"
        ],
        correct: 2
    },

    {
        question: "Agar Kuhu ko chocolate mile toh kya karegi? 🍫",
        answers: [
            "Bhaiya ko degi ❤️",
            "Khud kha jayegi 😂",
            "Mummy ko degi",
            "Phek degi"
        ],
        correct: 1
    },

    {
        question: "Bhaiya Kuhu ko pareshan kare toh Kuhu kya karegi? 😈",
        answers: [
            "Ignore karegi",
            "Mummy se complaint 😂",
            "Bhaiya ko pareshan karegi",
            "Dono 2 aur 3 😜"
        ],
        correct: 3
    },

    {
        question: "Raksha Bandhan par bhai ko kya promise karna chahiye? ❤️",
        answers: [
            "Behen ki care karna",
            "Hamesha support karna",
            "Uski protection karna",
            "Ye sabhi 🥰"
        ],
        correct: 3
    },

    {
        question: "Kuhu bhaiya ke liye kya hai? ❤️",
        answers: [
            "Sirf behen",
            "Best little sister 🥰",
            "Neighbour",
            "Teacher"
        ],
        correct: 1
    },

    {
        question: "Bhai-behen ke bond ki sabse special baat kya hai? 💕",
        answers: [
            "Fights ke baad bhi pyaar ❤️",
            "Sirf gifts",
            "Sirf photos",
            "Sirf chocolates"
        ],
        correct: 0
    },

    {
        question: "Kuhu ko bhaiya se gift mein kya chahiye ho sakta hai? 🎁",
        answers: [
            "Chocolate 🍫",
            "Teddy 🧸",
            "Money 💰",
            "Sab kuch 😂"
        ],
        correct: 3
    },

    {
        question: "Agar Kuhu bole 'Bhaiya mujhe ye chahiye' toh? 😂",
        answers: [
            "Bhaiya turant de denge 😇",
            "Pehle price dekhenge 💸",
            "Mummy se poochhenge 😂",
            "Depends on mood 😜"
        ],
        correct: 1
    },

    {
        question: "Kuhu ki cutest quality kya ho sakti hai? 🥰",
        answers: [
            "Uski smile 😊",
            "Uski shararatein 😜",
            "Uska cute nature ❤️",
            "Sabhi"
        ],
        correct: 3
    },

    {
        question: "Bhaiya aur Kuhu ki memories kya hain? 📸",
        answers: [
            "Fights",
            "Masti",
            "Laughs",
            "Sabhi ❤️"
        ],
        correct: 3
    },

    {
        question: "Agar Kuhu rooth jaaye toh bhaiya ko kya karna chahiye? 🥺",
        answers: [
            "Manana ❤️",
            "Ignore karna",
            "Aur pareshan karna 😂",
            "Bhagna"
        ],
        correct: 0
    },

    {
        question: "Kuhu bhaiya ko rakhi baandhte waqt kya bolegi? 🎀",
        answers: [
            "Happy Raksha Bandhan ❤️",
            "Happy Birthday",
            "Good Morning",
            "Bye Bhaiya 😂"
        ],
        correct: 0
    },

    {
        question: "Bhaiya Kuhu ko kabhi akela feel hone denge? ❤️",
        answers: [
            "Never ❤️",
            "Haan",
            "Maybe",
            "Pata nahi"
        ],
        correct: 0
    },

    {
        question: "Kuhu bhaiya ki kya ban sakti hai? 😎",
        answers: [
            "Partner in crime 😈",
            "Secret keeper 🤫",
            "Best friend ❤️",
            "All of these 🥰"
        ],
        correct: 3
    },

    {
        question: "Bhaiya Kuhu ki kis cheez ko sabse zyada miss karenge? 🥺",
        answers: [
            "Uski masti",
            "Uski smile",
            "Uski awaaz",
            "Sab kuch ❤️"
        ],
        correct: 3
    },

    {
        question: "Kuhu aur bhaiya ka bond kaisa hai? ❤️",
        answers: [
            "Normal",
            "Special",
            "Unbreakable 💪",
            "Sabse cute 🥰"
        ],
        correct: 3
    },

    {
        question: "Kuhu ko bhaiya kitna pyaar karte hain? ❤️",
        answers: [
            "Thoda",
            "Bahut",
            "Bahut zyada",
            "Limit se bhi zyada ❤️♾️"
        ],
        correct: 3
    },

    {
        question: "Kuhu agar bhaiya ko secret bataye toh? 🤫",
        answers: [
            "Secret safe 🔐",
            "Sabko bata denge 😂",
            "Mummy ko bata denge",
            "Instagram par daal denge"
        ],
        correct: 0
    },

    {
        question: "Kuhu ko bhaiya ki daant kaisi lagti hogi? 😂",
        answers: [
            "Bilkul pasand",
            "Thodi annoying 😜",
            "Bahut annoying",
            "Funny 😂"
        ],
        correct: 1
    },

    {
        question: "Bhaiya aur Kuhu ek saath kya kar sakte hain? 😍",
        answers: [
            "Masti",
            "Movies 🎬",
            "Food 🍕",
            "Sabhi ❤️"
        ],
        correct: 3
    },

    {
        question: "Kuhu ko bhaiya se sabse important cheez kya milti hai? ❤️",
        answers: [
            "Pyaar",
            "Support",
            "Protection",
            "Sabhi ❤️"
        ],
        correct: 3
    },

    {
        question: "Kuhu hamesha bhaiya ki kya rahegi? 🥰",
        answers: [
            "Little sister ❤️",
            "Friend",
            "Partner",
            "Sabhi"
        ],
        correct: 0
    },

    {
        question: "Last question... Kuhu duniya ki best little sister hai? 😎❤️",
        answers: [
            "YESSSS ❤️",
            "Obviously 😍",
            "Bilkul!",
            "Isme question kya hai? 😂"
        ],
        correct: 3
    }
];


// ==========================================
// ELEMENTS
// ==========================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

const feedback = document.getElementById("feedback");
const feedbackIcon = document.getElementById("feedback-icon");
const feedbackText = document.getElementById("feedback-text");

const finalScore = document.getElementById("final-score");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");


// ==========================================
// VARIABLES
// ==========================================

let currentQuestionIndex = 0;
let score = 0;


// ==========================================
// START QUIZ
// ==========================================

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQuestionIndex = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}


// ==========================================
// SHOW QUESTION
// ==========================================

function showQuestion() {

    resetState();

    const currentQuestion = questions[currentQuestionIndex];

    questionElement.innerText = currentQuestion.question;

    questionNumber.innerText =
        `Question ${currentQuestionIndex + 1} / ${questions.length}`;

    scoreElement.innerText =
        `Score: ${score} ❤️`;

    // Progress
    const progress =
        ((currentQuestionIndex) / questions.length) * 100;

    progressBar.style.width = `${progress}%`;


    currentQuestion.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.innerText = answer;

        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);

    });
}


// ==========================================
// RESET QUESTION STATE
// ==========================================

function resetState() {

    nextBtn.classList.add("hidden");
    feedback.classList.add("hidden");

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


// ==========================================
// SELECT ANSWER
// ==========================================

function selectAnswer(selectedIndex) {

    const currentQuestion = questions[currentQuestionIndex];

    const buttons =
        answerButtons.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });


    if (selectedIndex === currentQuestion.correct) {

        buttons[selectedIndex].classList.add("correct");

        score++;

        feedbackIcon.innerText = "🎉";
        feedbackText.innerText =
            "Correct! Kuhu tum toh genius nikli! 😍";

        feedback.classList.remove("hidden");

    } else {

        buttons[selectedIndex].classList.add("wrong");

        buttons[currentQuestion.correct]
            .classList.add("correct");

        feedbackIcon.innerText = "😂";
        feedbackText.innerText =
            "Oops! Wrong answer... Bhaiya ko pata tha! 😜";

        feedback.classList.remove("hidden");
    }


    scoreElement.innerText =
        `Score: ${score} ❤️`;

    nextBtn.classList.remove("hidden");
}


// ==========================================
// NEXT QUESTION
// ==========================================

nextBtn.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// ==========================================
// SHOW RESULT
// ==========================================

function showResult() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.innerText = score;

    const percentage =
        (score / questions.length) * 100;


    if (percentage === 100) {

        resultTitle.innerText =
            "🏆 Perfect Score!";

        resultMessage.innerText =
            "Kuhu ne toh quiz mein dhoom macha di! ❤️ You are absolutely amazing! 🥳";

    }

    else if (percentage >= 80) {

        resultTitle.innerText =
            "🥰 Amazing Kuhu!";

        resultMessage.innerText =
            "Bahut badhiya! Bhaiya ko tum par proud hai! ❤️";

    }

    else if (percentage >= 60) {

        resultTitle.innerText =
            "😎 Very Good!";

        resultMessage.innerText =
            "Achha score hai! Lekin Bhaiya ko aur better expect tha 😂❤️";

    }

    else if (percentage >= 40) {

        resultTitle.innerText =
            "😂 Not Bad!";

        resultMessage.innerText =
            "Thoda aur practice karo Kuhu! Agli baar full marks chahiye 😜";

    }

    else {

        resultTitle.innerText =
            "🤣 Kuhu!!!";

        resultMessage.innerText =
            "Lagta hai Kuhu ne questions se zyada masti par focus kiya! 😂❤️";
    }

    // Complete progress
    progressBar.style.width = "100%";
}


// ==========================================
// RESTART QUIZ
// ==========================================

restartBtn.addEventListener("click", () => {

    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    progressBar.style.width = "0%";

});
