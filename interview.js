// ==========================================
// QUESTION SETS
// ==========================================

const questionSets = {

    hr: [
        "Tell me about yourself.",
        "What are your strengths and weaknesses?",
        "Why should we hire you?",
        "Why do you want to join our company?",
        "Where do you see yourself in five years?",
        "Tell me about your project.",
        "What are your technical skills?",
        "How do you handle pressure?",
        "Describe a challenging situation you faced.",
        "Do you have any questions for us?"
    ],

    webtech: [
        "What is HTML?",
        "What is CSS?",
        "What is JavaScript?",
        "What is the difference between HTML and HTML5?",
        "What is the CSS box model?",
        "What is Flexbox?",
        "What is CSS Grid?",
        "What is DOM in JavaScript?",
        "What is event handling in JavaScript?",
        "What is responsive web design?"
    ],

    api: [
        "What is an API?",
        "What is REST API?",
        "What is HTTP?",
        "What are HTTP methods?",
        "What is GET method?",
        "What is POST method?",
        "What is PUT method?",
        "What is DELETE method?",
        "What is JSON?",
        "What is the difference between REST and SOAP?"
    ],

    java: [
        "What is Java?",
        "What are the main features of Java?",
        "What is JVM?",
        "What is JDK and JRE?",
        "What is OOP?",
        "What is inheritance?",
        "What is polymorphism?",
        "What is encapsulation?",
        "What is abstraction?",
        "What is exception handling in Java?"
    ],

    python: [
        "What is Python?",
        "What are the features of Python?",
        "What is a variable in Python?",
        "What are Python data types?",
        "What is a list?",
        "What is a tuple?",
        "What is a dictionary?",
        "What is a function?",
        "What is exception handling?",
        "What is OOP in Python?"
    ],

    cpp: [
        "What is C++?",
        "What are the features of C++?",
        "What is a class?",
        "What is an object?",
        "What is inheritance?",
        "What is polymorphism?",
        "What is encapsulation?",
        "What is constructor?",
        "What is destructor?",
        "What is virtual function?"
    ],

    react: [
        "What is React?",
        "What are the main features of React?",
        "What is a component in React?",
        "What is JSX?",
        "What is the difference between props and state?",
        "What is useState?",
        "What is useEffect?",
        "What is Virtual DOM?",
        "What is conditional rendering?",
        "What is React Router?"
    ],

    dsa: [
        "What is Data Structure?",
        "What is an array?",
        "What is a linked list?",
        "What is a stack?",
        "What is a queue?",
        "What is a binary tree?",
        "What is a Binary Search Tree?",
        "What is a graph?",
        "What is time complexity?",
        "What is the difference between linear search and binary search?"
    ],

    aiml: [
        "What is Artificial Intelligence?",
        "What is Machine Learning?",
        "What is the difference between AI and ML?",
        "What is supervised learning?",
        "What is unsupervised learning?",
        "What is training data?",
        "What is a machine learning model?",
        "What is overfitting?",
        "What is classification?",
        "What is regression?"
    ],

    uiux: [
        "What is UI design?",
        "What is UX design?",
        "What is the difference between UI and UX?",
        "What is user research?",
        "What is wireframing?",
        "What is a prototype?",
        "What is usability?",
        "What is responsive design?",
        "What is a design system?",
        "What are the principles of good UI design?"
    ],

    c: [
        "What is C programming?",
        "What are the features of C?",
        "What is a variable?",
        "What are data types in C?",
        "What is a pointer?",
        "What is an array?",
        "What is a function?",
        "What is a structure?",
        "What is the difference between structure and union?",
        "What is malloc and calloc?"
    ],

    coding: [
        "Write a program to reverse a string.",
        "Write a program to check whether a number is prime.",
        "Write a program to find factorial of a number.",
        "Write a program to check palindrome.",
        "Find the largest element in an array.",
        "Write a program to reverse an array.",
        "Find duplicate elements in an array.",
        "Count vowels in a string.",
        "Sort an array.",
        "Generate Fibonacci series."
    ]
};


// ==========================================
// GET CATEGORY FROM URL
// ==========================================

const urlParams =
    new URLSearchParams(window.location.search);

let category =
    urlParams.get("category");

if (category) {
    category =
        category.toLowerCase().trim();
}

if (!questionSets[category]) {
    category = "hr";
}

const questions =
    questionSets[category];
let currentQuestion = 0;

let userAnswers = [];

let timeLeft = 120;

let timer;

const questionElement =
    document.getElementById("question");

const answerElement =
    document.getElementById("answer");

const numberElement =
    document.getElementById("number");

const nextButton =
    document.getElementById("next");

const previousButton =
    document.getElementById("previous");

function showQuestion() {

    questionElement.textContent =
        questions[currentQuestion];

    numberElement.textContent =
        `${currentQuestion + 1} / ${questions.length}`;

    answerElement.value =
        userAnswers[currentQuestion] || "";

    updateWords();

}

function saveCurrentAnswer() {

    userAnswers[currentQuestion] =
        answerElement.value.trim();

}
function updateWords() {

    const text =
        answerElement.value.trim();

    const words =
        text === ""
            ? 0
            : text.split(/\s+/).length;

    console.log("Words:", words);

}
nextButton.addEventListener(
    "click",
    function () {

        saveCurrentAnswer();

        if (
            currentQuestion <
            questions.length - 1
        ) {

            currentQuestion++;

            showQuestion();

        } else {

            alert(
                "You have completed all questions!"
            );

        }

    }
);


previousButton.addEventListener(
    "click",
    function () {

        saveCurrentAnswer();

        if (currentQuestion > 0) {

            currentQuestion--;

            showQuestion();

        }

    }
);


document
    .getElementById("showResult")
    .addEventListener(
        "click",
        function () {

            saveCurrentAnswer();

            localStorage.setItem(
                "interviewAnswers",
                JSON.stringify(userAnswers)
            );

            localStorage.setItem(
                "interviewQuestions",
                JSON.stringify(questions)
            );

            localStorage.setItem(
                "interviewCategory",
                category
            );

            window.location.href =
                "result.html";

        }
    );
answerElement.addEventListener(
    "input",
    updateWords
);

const camera =
    document.getElementById("camera");

const placeholder =
    document.getElementById("placeholder");

const startCamera =
    document.getElementById("startCamera");

const stopCamera =
    document.getElementById("stopCamera");

const muteButton =
    document.getElementById("mute");

let stream = null;



startCamera.addEventListener(
    "click",
    async function () {

        try {

            stream =
                await navigator.mediaDevices
                    .getUserMedia({
                        video: true,
                        audio: true
                    });

            camera.srcObject =
                stream;

            placeholder.style.display =
                "none";

        } catch (error) {

            alert(
                "Camera permission denied!"
            );

        }

    }
);




stopCamera.addEventListener(
    "click",
    function () {

        if (stream) {

            stream
                .getTracks()
                .forEach(
                    track => track.stop()
                );

            camera.srcObject = null;

            placeholder.style.display =
                "flex";

        }

    }
);

muteButton.addEventListener(
    "click",
    function () {

        if (!stream) {
            return;
        }

        const audioTrack =
            stream.getAudioTracks()[0];

        if (!audioTrack) {
            return;
        }

        audioTrack.enabled =
            !audioTrack.enabled;

        if (audioTrack.enabled) {

            muteButton.textContent =
                "🎤 Mute";

        } else {

            muteButton.textContent =
                "🔇 Unmute";

        }

    }
);

function startTimer() {

    timer =
        setInterval(
            function () {

                if (timeLeft <= 0) {

                    clearInterval(timer);

                    return;

                }

                timeLeft--;

                const minutes =
                    Math.floor(
                        timeLeft / 60
                    );

                const seconds =
                    timeLeft % 60;

                console.log(
                    `${minutes}:${seconds
                        .toString()
                        .padStart(2, "0")}`
                );

            },
            1000
        );

}


showQuestion();

startTimer();