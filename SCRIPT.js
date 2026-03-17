document.getElementById("registrationForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get trimmed values
    const name = document.getElementById("name").value.trim();
    const studentId = document.getElementById("studentId").value.trim(); // use the same id attribute
    const email = document.getElementById("email").value.trim();
    const program = document.getElementById("program").value;

    const messageEl = document.getElementById("message");
    messageEl.textContent = "";
    messageEl.className = "";

    // (Optional: keep client‑side validation as before)

    try {
        const response = await fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, studentId, email, program })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage("✅ Registration Successful!", "success");
            // Optionally reset the form
            // document.getElementById("registrationForm").reset();
        } else {
            showMessage(`❌ ${data.error}`, "error");
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage("❌ Network error. Please try again.", "error");
    }
});