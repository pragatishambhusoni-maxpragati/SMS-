import {
    auth,
    signInWithEmailAndPassword
} from "./firebase.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.textContent = "Checking login...";

    try {

        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        console.log("Admin login successful!");
        console.log("User ID:", userCredential.user.uid);

        message.textContent = "Login successful!";

        window.location.href = "add-student.html";
        


    } catch (error) {

        console.error("Login error:", error);

        message.textContent =
            "Login failed: " + error.message;

    }

});
