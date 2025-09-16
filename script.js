// Get references to input and result elements
let userInput = document.getElementById("date");
let result = document.getElementById("result");

// Prevent future dates from being selected
userInput.max = new Date().toISOString().split("T")[0];

// Main function: calculate age
function calculateAge() {
    // --- Birth date values ---
    let birthDate = new Date(userInput.value);
    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1; // +1 because months are 0-based
    let y1 = birthDate.getFullYear();

    // --- Today's date values ---
    let today = new Date();
    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    // --- Difference placeholders ---
    let d3, m3, y3;
    y3 = y2 - y1; // start with year difference

    // --- Calculate month difference ---
    if (m2 >= m1) {
        m3 = m2 - m1;
    } else {
        y3--; // borrow 1 year
        m3 = 12 + m2 - m1;
    }

    // --- Calculate day difference ---
    if (d2 >= d1) {
        d3 = d2 - d1;
    } else {
        m3--; // borrow 1 month
        d3 = getDaysInMonth(y2, m2 - 1) + d2 - d1; 
    }

    // --- If month became negative, fix it ---
    if (m3 < 0) {
        m3 = 11;
        y3--;
    }

    // --- Show result on page ---
    result.innerHTML = `You are <span>${y3}</span> years,
                        <span>${m3}</span> months and 
                        <span>${d3}</span> days old.`;
}

// Utility: find how many days are in a given month/year
function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}
