

import {
    db,
    collection,
    getCountFromServer
} from "./firebase.js";

console.log("Total Student JS is running!");

const button = document.getElementById("searchBtn");
const message = document.getElementById("message");

console.log("Button found:", button);

async function countStudents() {

    message.textContent = "Counting students...";

    try {

        const studentsRef = collection(db, "students");

        const snapshot = await getCountFromServer(studentsRef);

        const total = snapshot.data().count;

        message.textContent = "Total Students: " + total;

        console.log("Total Students:", total);

    }

    catch (error) {

        console.error("Firestore Error:", error);

        message.textContent = error.message;

    }
}

button.addEventListener("click", countStudents);

