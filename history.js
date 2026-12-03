

const interviewHistory = [

    {
        id: 1,
        category: "Web Technology",
        score: 85,
        date: "13 October 2026",
        duration: "12 min",
        questions: 10
    },

    {
        id: 2,
        category: "HR",
        score: 78,
        date: "11 October 2026",
        duration: "10 min",
        questions: 8
    },

    {
        id: 3,
        category: "Java",
        score: 65,
        date: "09 October 2026",
        duration: "15 min",
        questions: 12
    },

    {
        id: 4,
        category: "SQL",
        score: 52,
        date: "07 October 2026",
        duration: "9 min",
        questions: 10
    }

]

function loadStatistics() {

    const total =
        interviewHistory.length;

    const scores =
        interviewHistory.map(item => item.score);

    const best =
        Math.max(...scores);

    const average =
        Math.round(
            scores.reduce(
                (sum, score) => sum + score,
                0
            ) / scores.length
        )

    document.getElementById(
        "totalInterviews"
    ).textContent = total;

    document.getElementById(
        "bestScore"
    ).textContent = best + "%";

    document.getElementById(
        "averageScore"
    ).textContent = average + "%";

    let totalMinutes = 0;

    interviewHistory.forEach(item => {

        totalMinutes +=
            parseInt(item.duration);

    });


    if (totalMinutes >= 60) {

        const hours =
            Math.floor(totalMinutes / 60);

        const minutes =
            totalMinutes % 60;

        document.getElementById(
            "practiceTime"
        ).textContent =
            hours + "h " + minutes + "m";

    } else {

        document.getElementById(
            "practiceTime"
        ).textContent =
            totalMinutes + "m";

    }

}
function filterHistory() {

    const category =
        document.getElementById(
            "categoryFilter"
        ).value;

    const scoreFilter =
        document.getElementById(
            "scoreFilter"
        ).value;


    const cards =
        document.querySelectorAll(
            ".history-card"
        );

    let visibleCount = 0;


    cards.forEach(card => {

        const cardCategory =
            card.dataset.category;

        const cardScore =
            parseInt(card.dataset.score);


        let categoryMatch =
            category === "all" ||
            cardCategory === category;


        let scoreMatch = true;


        if (scoreFilter === "excellent") {

            scoreMatch = cardScore >= 80;

        }

        else if (scoreFilter === "good") {

            scoreMatch =
                cardScore >= 60 &&
                cardScore < 80;

        }

        else if (scoreFilter === "improve") {

            scoreMatch = cardScore < 60;

        }


        if (categoryMatch && scoreMatch) {

            card.style.display = "flex";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    const emptyMessage =
        document.getElementById(
            "emptyMessage"
        );


    if (visibleCount === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}


function viewResult(id) {

    const interview =
        interviewHistory.find(
            item => item.id === id
        );


    if (!interview) {

        alert("Interview result not found.");

        return;

    }

    localStorage.setItem(
        "selectedInterview",
        JSON.stringify(interview)
    );
    window.location.href =
        "result.html";

}
function startNewInterview() {

    window.location.href =
        "category.html";

}
document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadStatistics();

    }
);