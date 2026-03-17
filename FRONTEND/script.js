
document.getElementById("registrationForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get trimmed values
    const name = document.getElementById("name").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const program = document.getElementById("program").value;

    const messageEl = document.getElementById("message");
    messageEl.textContent = ""; // Clear previous message
    messageEl.className = "";    // Remove any color classes

    // Remove all whitespace from the ID for validation
    const cleanedId = id.replace(/\s+/g, '');

    // Student ID validation: 5–10 alphanumeric characters (spaces ignored)
    if (!/^[a-zA-Z0-9]{5,10}$/.test(cleanedId)) {
        showMessage("Student ID must be 5-10 alphanumeric characters (spaces are ignored).", "error");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showMessage("Enter a valid email address (e.g., name@domain.com).", "error");
        return;
    }

    // Send data to server
    try {
        const response = await fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                studentId: cleanedId,
                email: email,
                program: program
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage("✅ " + data.message, "success");
            // Optional: clear form fields after success
            document.getElementById("registrationForm").reset();
        } else {
            showMessage("❌ " + data.error, "error");
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage("❌ Network error. Please try again.", "error");
    }
});

function showMessage(text, type) {
    const messageEl = document.getElementById("message");
    messageEl.textContent = text;
    messageEl.className = type; // 'success' or 'error'
}