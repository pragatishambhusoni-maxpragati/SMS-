import { db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// HTML elements
const category = document.getElementById("category");

const searchBtn = document.getElementById("searchBtn");

const studentTable = document.getElementById("studentTable");

const message = document.getElementById("message");

const total = document.getElementById("total");


// Search button
searchBtn.addEventListener("click", async function() {

    const selectedCategory = category.value;

    // Clear previous records
    studentTable.innerHTML = "";

    total.textContent = "";
    message.textContent = "";

    // Check category
    if (selectedCategory === "") {

        message.textContent = "Please select a category.";

        return;
    }

    message.textContent = "Loading student records...";

    try {

        // Create Firestore query
        const q = query(
            collection(db, "students"),
            where("category", "==", selectedCategory)
        );

        // Retrieve records
        const querySnapshot = await getDocs(q);

        let count = 0;

        // Display records
        querySnapshot.forEach((doc) => {

            const student = doc.data();

            const row = document.createElement("tr");

            const values = [
                student.name,
                student.enrollment,
                student.email,
                student.phone,
                student.course,
                student.semester,
                student.category
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            studentTable.appendChild(row);

            count++;

        });

        // Display result
        if (count > 0) {

            message.textContent = "Records retrieved successfully!";

            message.style.color = "green";

        } else {

            message.textContent =
                "No students found in this category.";

            message.style.color = "red";

        }

        total.textContent = "Total Students: " + count;

    }

    catch (error) {

        console.error("Firebase Error:", error);

        message.textContent =
            "Unable to retrieve records: " + error.message;

        message.style.color = "red";

    }

});
