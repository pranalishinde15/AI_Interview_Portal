const answers =
    JSON.parse(
        localStorage.getItem(
            "interviewAnswers"
        )
    ) || [];

const questions =
    JSON.parse(
        localStorage.getItem(
            "interviewQuestions"
        )
    ) || [];

const category =
    localStorage.getItem(
        "interviewCategory"
    ) || "hr";




const totalQuestions =
    questions.length;


let attempted = 0;

let skipped = 0;

answers.forEach(function(answer) {

    if (
        answer &&
        answer.trim() !== ""
    ) {

        attempted++;

    } else {

        skipped++;

    }

});

let totalScore = 0;

answers.forEach(function(answer) {

    if (
        !answer ||
        answer.trim() === ""
    ) {

        return;

    }

    const words =
        answer
            .trim()
            .split(/\s+/)
            .length;


    if (words <= 5) {

        totalScore += 3;

    }

    else if (words <= 15) {

        totalScore += 5;

    }

    else if (words <= 30) {

        totalScore += 7;

    }

    else if (words <= 50) {

        totalScore += 9;

    }

    else {

        totalScore += 10;

    }

});


let percentage = 0;

if (totalQuestions > 0) {

    percentage =
        Math.round(
            (
                totalScore /
                (totalQuestions * 10)
            ) * 100
        );

}


let correct = 0;

let wrong = 0;

answers.forEach(function(answer) {

    if (
        !answer ||
        answer.trim() === ""
    ) {

        return;

    }

    const words =
        answer
            .trim()
            .split(/\s+/)
            .length;


    if (words >= 30) {

        correct++;

    } else {

        wrong++;

    }

});


let performance;

let feedbackTitle;

let feedbackText;

let feedbackMessage;


if (percentage >= 90) {

    performance =
        "Excellent";

    feedbackTitle =
        "🏆 Excellent Work!";

    feedbackText =
        `You scored ${percentage}%. Your answers were detailed and well structured.`;

    feedbackMessage =
        "You are well prepared. Keep maintaining this confidence.";

}

else if (percentage >= 75) {

    performance =
        "Very Good";

    feedbackTitle =
        "⭐ Very Good!";

    feedbackText =
        `You scored ${percentage}%. You have shown good preparation.`;

    feedbackMessage =
        "Improve your answer depth to score even higher.";

}

else if (percentage >= 60) {

    performance =
        "Good";

    feedbackTitle =
        "👍 Good Performance!";

    feedbackText =
        `You scored ${percentage}%. You have a good basic understanding.`;

    feedbackMessage =
        "Practice more questions and give detailed answers.";

}

else if (percentage >= 40) {

    performance =
        "Needs Improvement";

    feedbackTitle =
        "⚠ Keep Practicing!";

    feedbackText =
        `You scored ${percentage}%. More preparation is needed.`;

    feedbackMessage =
        "Revise important concepts and practice regularly.";

}

else {

    performance =
        "Needs More Practice";

    feedbackTitle =
        "📚 Keep Learning!";

    feedbackText =
        `You scored ${percentage}%.`;

    feedbackMessage =
        "Focus on fundamentals and practice regularly.";

}
document.querySelector(
    ".subtitle"
).textContent =
    category.toUpperCase() +
    " INTERVIEW RESULT";

document.getElementById(
    "percentage"
).textContent =
    percentage + "%";


document.getElementById(
    "score"
).textContent =
    percentage;


document.getElementById(
    "performance"
).textContent =
    performance;


document.getElementById(
    "correctAnswers"
).textContent =
    `${correct} / ${totalQuestions}`;


document.getElementById(
    "wrongAnswers"
).textContent =
    `${wrong} / ${totalQuestions}`;

document.getElementById(
    "breakdownCorrect"
).textContent =
    correct;


document.getElementById(
    "breakdownWrong"
).textContent =
    wrong;


document.getElementById(
    "breakdownSkipped"
).textContent =
    skipped;

document.getElementById(
    "feedbackTitle"
).textContent =
    feedbackTitle;


document.getElementById(
    "feedbackText"
).textContent =
    feedbackText;


document.getElementById(
    "feedbackMessage"
).textContent =
    feedbackMessage;

const strengths =
    document.getElementById(
        "strengths"
    );

strengths.innerHTML = "";


if (percentage >= 75) {

    strengths.innerHTML +=
        "<p>• Good answer quality</p>";

}

if (
    attempted >=
    totalQuestions * 0.8
) {

    strengths.innerHTML +=
        "<p>• Good interview completion</p>";

}

if (percentage >= 60) {

    strengths.innerHTML +=
        "<p>• Good understanding</p>";

}

if (strengths.innerHTML === "") {

    strengths.innerHTML =
        "<p>• You attempted the interview</p>";

}
const improvements =
    document.getElementById(
        "improvements"
    );

improvements.innerHTML = "";


if (skipped > 0) {

    improvements.innerHTML +=
        `<p>• Attempt all questions (${skipped} skipped)</p>`;

}

if (percentage < 75) {

    improvements.innerHTML +=
        "<p>• Improve your technical knowledge</p>";

}

if (percentage < 60) {

    improvements.innerHTML +=
        "<p>• Practice more interview questions</p>";

}

if (improvements.innerHTML === "") {

    improvements.innerHTML =
        "<p>• Keep improving your confidence</p>";

}

function retryInterview() {

    window.location.href =
        "interview.html?category=" +
        category;

}