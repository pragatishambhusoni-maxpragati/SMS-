console.log("Student Management System Started!");

// Select the total students element

const totalStudents =
    document.getElementById("totalStudents");

// Temporary dashboard value

totalStudents.textContent = 0;

// for loding the login page

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function() {

    window.location.href = "login.html";

});



/// after login load add-student page 

