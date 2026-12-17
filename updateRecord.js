import { db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs,
    updateDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

let studentRef = null;

// HTML Elements
const enrollment = document.getElementById("enrollment");
const name = document.getElementById("name");
const email = document.getElementById("email");
const course = document.getElementById("course");
const message = document.getElementById("message");


// 1. SEARCH STUDENT

document.getElementById("searchBtn").addEventListener("click", async () => {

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
            studentRef = null;
            return;

        }

        // Get first matching student
        const studentDoc = snapshot.docs[0];

        studentRef = studentDoc.ref;

        const data = studentDoc.data();

        // Display existing information
        name.value = data.name || "";
        email.value = data.email || "";
        course.value = data.course || "";

        message.innerText = "Student record found!";

    }

    catch (error) {

        console.error(error);
        message.innerText = "Error searching student!";

    }

});


// 2. UPDATE STUDENT

document.getElementById("updateForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    if (!studentRef) {
        message.innerText = "Search student first!";
        return;
    }

    try {

        await updateDoc(studentRef, {

            name: name.value.trim(),
            email: email.value.trim(),
            course: course.value.trim()

        });

        message.innerText = "Student record updated successfully!";

    }

    catch (error) {

        console.error(error);
        message.innerText = "Error updating student record!";

    }

});
