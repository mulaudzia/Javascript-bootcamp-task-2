
var nameInput = document.getElementById("studentName");
var markInput = document.getElementById("studentMark");
var submitBtn = document.getElementById("submitBtn");
var resultArea = document.getElementById("resultArea");
var studentList = document.getElementById("studentList");
 
 
function checkGrade() {
 
    var name = nameInput.value;
    var mark = parseInt(markInput.value);
 
    if (name == "") {
        resultArea.textContent = "Please enter a student name!";
        resultArea.style.color = "orange";
        return;
    }
 
    if (isNaN(mark) || mark < 0 || mark > 100) {
        resultArea.textContent = "Please enter a valid mark between 0 and 100!";
        resultArea.style.color = "orange";
        return;
    }
 
    var grade;
    var result;
 
    if (mark >= 80 && mark <= 100) {
        result = "PASS";
        grade = "Distinction";
    } else if (mark >= 65 && mark <= 79) {
        result = "PASS";
        grade = "Merit";
    } else if (mark >= 50 && mark <= 64) {
        result = "PASS";
        grade = "Pass";
    } else {
        result = "FAIL";
        grade = "Fail";
    }
 
    
    if (result == "PASS") {
        resultArea.innerHTML = "<span class='pass'>" + name + " - " + result + " (" + grade + ")" + "</span>";
    } else {
        resultArea.innerHTML = "<span class='fail'>" + name + " - " + result + " (" + grade + ")" + "</span>";
    }
 
    
    var listItem = document.createElement("li");
    listItem.textContent = name + " | Mark: " + mark + " | " + result + " - " + grade;
 
    if (result == "PASS") {
        listItem.style.color = "green";
    } else {
        listItem.style.color = "red";
    }
 
    studentList.appendChild(listItem); 
 
    nameInput.value = "";
    markInput.value = "";
}
 

submitBtn.addEventListener("click", checkGrade);

