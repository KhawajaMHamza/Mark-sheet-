
const totalMarks = 600;

let english = 85;
let math = 90;
let science = 80;
let physics = 75;
let computer = 95;
let urdu = 82;

let obtainedMarks = english + math + science + physics + computer + urdu;
let percentage = (obtainedMarks / totalMarks) * 100;

let grade = (percentage >= 80) ? "A+" :
            (percentage >= 70) ? "A" :
            (percentage >= 60) ? "B" :
            (percentage >= 50) ? "C" : "Fail";

document.write(`
    <div class="result">
        <h3>Result</h3>
        <p><strong>Total Marks:</strong> ${totalMarks}</p>
        <p><strong>Obtained Marks:</strong> ${obtainedMarks}</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Grade:</strong> ${grade}</p>
    </div>
`);
