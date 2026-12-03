
document.addEventListener("DOMContentLoaded", function () {

    const studentData = JSON.parse(
        localStorage.getItem("studentProfile")
    );

    if (!studentData) {
        console.log("No student profile found.");

        return;
    }

    const nameElement = document.querySelector(".profile-info h1");
    const roleElement = document.querySelector(".profile-info .role");
    const locationElement = document.querySelector(".location");

    if (nameElement) {
        nameElement.textContent = studentData.name || "Student Name";
    }

    if (roleElement) {
        roleElement.textContent =
            studentData.role || "Student • Aspiring Software Developer";
    }

    if (locationElement) {
        locationElement.innerHTML =
            `<i class="fa-solid fa-location-dot"></i> 
             ${studentData.location || "India"}`;
    }

    const aboutText = document.querySelector(".about-section p");

    if (aboutText) {
        aboutText.textContent =
            studentData.about ||
            "Passionate student interested in technology, software development and continuous learning.";
    }

    const detailRows = document.querySelectorAll(".detail-row");

    detailRows.forEach(function (row) {

        const label = row.querySelector("span");
        const value = row.querySelector("strong");

        if (!label || !value) return;

        const field = label.textContent.trim();

        if (field === "Full Name") {
            value.textContent = studentData.name || "-";
        }

        else if (field === "Email") {
            value.textContent = studentData.email || "-";
        }

        else if (field === "Education") {
            value.textContent = studentData.education || "-";
        }

        else if (field === "Experience") {
            value.textContent = studentData.experience || "Fresher";
        }

        else if (field === "Career Goal") {
            value.textContent = studentData.careerGoal || "-";
        }

    });


    const skillsContainer = document.querySelector(".skills");

    if (skillsContainer && studentData.skills) {

        skillsContainer.innerHTML = "";

        let skillsArray = [];


        if (Array.isArray(studentData.skills)) {
            skillsArray = studentData.skills;
        }

        else {
            skillsArray = studentData.skills
                .split(",")
                .map(skill => skill.trim());
        }


        skillsArray.forEach(function (skill) {

            if (skill !== "") {

                const skillElement = document.createElement("span");

                skillElement.textContent = skill;

                skillsContainer.appendChild(skillElement);
            }

        });
    }

    const avatar = document.querySelector(".avatar");

    if (avatar && studentData.photo) {

        avatar.innerHTML = "";

        const image = document.createElement("img");

        image.src = studentData.photo;

        image.alt = studentData.name || "Student";

        image.style.width = "100%";
        image.style.height = "100%";
        image.style.objectFit = "cover";
        image.style.borderRadius = "50%";

        avatar.appendChild(image);
    }

    const statBoxes = document.querySelectorAll(".stat-box");

    if (statBoxes.length >= 4) {

        statBoxes[0]
            .querySelector("h3")
            .textContent = studentData.interviews || "0";


        statBoxes[1]
            .querySelector("h3")
            .textContent =
            studentData.bestScore
                ? studentData.bestScore + "%"
                : "0%";

        statBoxes[2]
            .querySelector("h3")
            .textContent =
            studentData.practiceTime || "0h";


        statBoxes[3]
            .querySelector("h3")
            .textContent =
            studentData.rating || "0";
    }


    const performanceScore =
        document.querySelector(".performance-heading > strong");

    const progressBar =
        document.querySelector(".progress-bar");

    if (studentData.performance) {

        if (performanceScore) {
            performanceScore.textContent =
                studentData.performance + "%";
        }

        if (progressBar) {
            progressBar.style.width =
                studentData.performance + "%";
        }
    }


    const performanceDetails =
        document.querySelectorAll(".performance-details strong");

    if (performanceDetails.length >= 3) {

        performanceDetails[0].textContent =
            (studentData.technical || 0) + "%";

        performanceDetails[1].textContent =
            (studentData.communication || 0) + "%";

        performanceDetails[2].textContent =
            (studentData.confidence || 0) + "%";
    }

});



const editButton = document.querySelector(".edit-btn");

if (editButton) {

    editButton.addEventListener("click", function () {

        alert("Edit Profile feature will be available soon!");

    });

}



const startInterviewButton =
    document.querySelector(".primary-btn");

if (startInterviewButton) {

    startInterviewButton.addEventListener("click", function () {

        window.location.href = "category.html";

    });

}

const historyButton =
    document.querySelector(".secondary-btn");

if (historyButton) {

    historyButton.addEventListener("click", function () {

        window.location.href = "history.html";

    });

}