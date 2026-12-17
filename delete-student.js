
import {
    getFirestore,
    collection,
    query,
    where,
    getDocs,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { app } from "./firebase.js";

const db = getFirestore(app);

const deleteBtn = document.getElementById("deleteBtn");
const enrollmentInput = document.getElementById("enrollment");
const message = document.getElementById("message");

deleteBtn.addEventListener("click", async () => {

    const enrollment = enrollmentInput.value.trim();

    if (enrollment === "") {
        message.innerText = "Please enter enrollment number.";
        return;
    }

    try {

        // Find student using enrollment number
        const q = query(
            collection(db, "students"),
            where("enrollment", "==", enrollment)
        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            message.innerText = "Student record not found.";
            return;
        }

        // Delete matching student records
        for (const student of snapshot.docs) {
            await deleteDoc(student.ref);
        }

        message.innerText = "Student deleted successfully!";

        enrollmentInput.value = "";

    } catch (error) {

        console.error(error);

        message.innerText = "Error deleting student: " + error.message;

    }

});
