import { db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const enrollment = document.getElementById("enrollment");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const studentDetails = document.getElementById("studentDetails");

searchBtn.addEventListener("click", async () => {

    const enrollmentValue = enrollment.value.trim();

    if (!enrollmentValue) {
        message.innerText = "Enter enrollment number!";
        return;
    }

    try {

        const q = query(
            collection(db, "students"),
            where("enrollment", "==", enrollmentValue)
        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            message.innerText = "Student not found!";
            studentDetails.innerHTML = "";
            return;
        }

        const data = snapshot.docs[0].data();

        studentDetails.innerHTML = `
            <h3>Student Details</h3>
            <p>Name: ${data.name || ""}</p>
            <p>Email: ${data.email || ""}</p>
            <p>Course: ${data.course || ""}</p>
            <p>Enrollment: ${data.enrollment || ""}</p>
        `;

        message.innerText = "Student found!";

    } catch (error) {

        console.error(error);
        message.innerText = "Error retrieving student!";

    }

});


          
