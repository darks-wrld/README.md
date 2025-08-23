document.addEventListener('DOMContentLoaded', () => {

    // --- GPA Checker Logic ---
    const checkGpaForm = document.getElementById('check-gpa-form');
    const gpaResultDiv = document.getElementById('gpa-result');

    if (checkGpaForm) {
        checkGpaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentCwaInput = document.getElementById('current-cwa');
            const cwa = parseFloat(currentCwaInput.value);

            if (isNaN(cwa) || cwa < 0 || cwa > 100) {
                gpaResultDiv.innerHTML = `<p style="color: red;">Please enter a valid CWA (0-100).</p>`;
                return;
            }

            // Assuming a GPA scale where 100 CWA = 4.0 GPA
            const gpa = Math.max(0, (cwa / 20) - 1);
            gpaResultDiv.innerHTML = `<p>Your GPA is: ${gpa.toFixed(2)}</p>`;
        });
    }


    // --- CWA/GPA Calculator Logic ---
    const addCourseBtn = document.getElementById('add-course');
    const coursesContainer = document.getElementById('courses-container');
    const calculatorForm = document.getElementById('calculator-form');
    const calculationResultDiv = document.getElementById('calculation-result');

    if (addCourseBtn) {
        addCourseBtn.addEventListener('click', () => {
            const newCourse = document.createElement('div');
            newCourse.classList.add('course');
            newCourse.innerHTML = `
                <input type="text" placeholder="e.g., Data Structures" class="subject" required>
                <input type="number" placeholder="e.g., 3" class="credit-hours" min="1" required>
                <input type="number" placeholder="e.g., 75" class="marks" min="0" max="100" required>
            `;
            coursesContainer.appendChild(newCourse);
        });
    }

    if (calculatorForm) {
        calculatorForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const courses = coursesContainer.querySelectorAll('.course');
            let totalPoints = 0;
            let totalCredits = 0;
            let allInputsValid = true;

            courses.forEach(course => {
                const creditHoursInput = course.querySelector('.credit-hours');
                const marksInput = course.querySelector('.marks');

                const creditHours = parseFloat(creditHoursInput.value);
                const marks = parseFloat(marksInput.value);

                if (isNaN(creditHours) || isNaN(marks) || creditHours <= 0 || marks < 0 || marks > 100) {
                    allInputsValid = false;
                } else {
                    totalCredits += creditHours;
                    totalPoints += calculateGradePoints(marks) * creditHours;
                }
            });

            if (!allInputsValid || totalCredits === 0) {
                calculationResultDiv.innerHTML = `<p style="color: red;">Please ensure all fields are filled correctly.</p>`;
                return;
            }

            const cwa = totalPoints / totalCredits;
            const gpa = Math.max(0, (cwa / 20) - 1);

            calculationResultDiv.innerHTML = `
                <p>Your Calculated CWA is: ${cwa.toFixed(2)}</p>
                <p>Your Calculated GPA is: ${gpa.toFixed(2)}</p>
            `;
        });
    }

    function calculateGradePoints(marks) {
        if (marks >= 80) return 100;
        if (marks >= 75) return 80;
        if (marks >= 70) return 75;
        if (marks >= 65) return 70;
        if (marks >= 60) return 65;
        if (marks >= 55) return 60;
        if (marks >= 50) return 55;
        if (marks >= 45) return 50;
        if (marks >= 40) return 45;
        return 0;
    }

});
