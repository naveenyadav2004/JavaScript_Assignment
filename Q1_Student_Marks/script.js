
// Original marks of 5 students
const marks = [78, 45, 32, 90, 65];

// Display original marks using forEach()
let original = [];

marks.forEach(function(mark) {
    original.push(mark);
});

document.getElementById("originalMarks").textContent =
    original.join(", ");


// Filter students who passed (marks >= 40)
const passedStudents = marks.filter(function(mark) {
    return mark >= 40;
});

document.getElementById("passedMarks").textContent =
    passedStudents.join(", ");


// Add 5 grace marks using map()
const updatedMarks = marks.map(function(mark) {
    return mark + 5;
});

document.getElementById("updatedMarks").textContent =
    updatedMarks.join(", ");


// Calculate average using reduce()
function calculateAverage() {
    const total = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    return total / marks.length;
}

document.getElementById("averageMarks").textContent =
    calculateAverage();
