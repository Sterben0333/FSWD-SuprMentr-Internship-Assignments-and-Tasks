
/* Assignment 28/02/2026 */
/* Assignment name : Student Manager */
/* Assignment Description : Use arrays & objects to store student marks and calculate averages. */

// call function when page loads
window.onload = displayStudents;

let Students = [
    {
        FirstName : "Vyomdhip",
        LastName : "P",
        Department : "Computer Science & Engineering",
        SubjectsMarks : {
            MATHEMATICS : 70,
            CAED : 93,
            CLOUDCOMPUTING : 70,
            MACHINELEARNING : 80,
            SOFTWARETESTINGAUTOMATION : 100   
        }
    },
    {
        FirstName : "Tejas",
        LastName : "JT",
        Department : "Computer Science & Engineering",
        SubjectsMarks : {
            MATHEMATICS : 85,
            CAED : 90,
            CLOUDCOMPUTING : 80,
            MACHINELEARNING : 85,
            SOFTWARETESTINGAUTOMATION : 95   
        }
    },
    {
        FirstName : "Tarun",
        LastName : "Kumar",
        Department : "Computer Science & Engineering",
        SubjectsMarks : {
            MATHEMATICS : 85,
            CAED : 85,
            CLOUDCOMPUTING : 75,
            MACHINELEARNING : 90,
            SOFTWARETESTINGAUTOMATION : 90   
        }
    },
    {
        FirstName : "Sanath",
        LastName : "Kumar",
        Department : "Information Science and Engineering",
        SubjectsMarks : {
            MATHEMATICS : 70,
            CAED : 85,
            CLOUDCOMPUTING : 70,
            MACHINELEARNING : 85,
            SOFTWARETESTINGAUTOMATION : 85   
        }
    },
    {
        FirstName : "Vikas",
        LastName : "Gowda",
        Department : "Information Science and Engineering",
        SubjectsMarks : {
            MATHEMATICS : 60,
            CAED : 100,
            CLOUDCOMPUTING : 78,
            MACHINELEARNING : 85,
            SOFTWARETESTINGAUTOMATION : 95   
        }
    }
];

function calculateAverage(subjects) {
    let marks = Object.values(subjects);
    let sum = marks.reduce((total, mark) => total + mark, 0);
    return (sum / marks.length).toFixed(2);
}

function displayStudents() {
    let container = document.getElementById("studentList");
    container.innerHTML = "";

    Students.forEach((student, index) => {

        let avg = calculateAverage(student.SubjectsMarks);

        let subjectsHTML = "";
        for (let subject in student.SubjectsMarks) {
            subjectsHTML += `<p>${subject}: ${student.SubjectsMarks[subject]}</p>`;
        }

        // BAR WIDTH (based on percentage)
        let barWidth = avg + "%";

        let card = `
            <div class="student-card">
                <h3>${student.FirstName} ${student.LastName}</h3>
                <p><strong>Department:</strong> ${student.Department}</p>

                <div class="subjects">
                    <strong>Marks:</strong>
                    ${subjectsHTML}
                </div>

                <p><strong>Average:</strong> ${avg}</p>

                <div class="bar-container">
                    <div class="bar" style="width:${barWidth}">
                        ${avg}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML += card;
    });
}