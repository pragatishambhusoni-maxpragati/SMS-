import {
    db,
    collection,
    addDoc
} from "./firebase.js";
console.log("ADD STUDENT JS LOADED");
const form = document.getElementById("studentForm");
console.log("Form found:", form);

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    // 1. Collect student information
    const name = document.getElementById("name").value.trim();
    const enrollment = document.getElementById("enrollment").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value;
    const semester = document.getElementById("semester").value;
    const category = document.getElementById("category").value;
    // 2. Create student object
    const student = {
        name: name,
        enrollment: enrollment,
        email: email,
        phone: phone,
        course: course,
        semester: semester,
        category: category,
        createdAt: new Date()
    };

    // 3. Save student information to Firestore
    try {

        const docRef = await addDoc(
            collection(db, "students"),
            student
        );

        console.log("Student saved successfully!");
        console.log("Student ID:", docRef.id);

        // 4. Show success message
        document.getElementById("message").textContent =
            "Student added successfully!";

        // 5. Clear form
        form.reset();

    } catch (error) {

        console.error("Firebase Error:", error);

        document.getElementById("message").textContent =
            "Unable to save student: " + error.message;

    }

});
