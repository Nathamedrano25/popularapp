document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (data.success) {
            form.reset(); // Limpia los campos
            if (data.role === "admin") {
                window.location.href = "/adminpage";
            } else {
                window.location.href = "/userpage";
            }
        } else {
            alert(data.error || "Error al iniciar sesión");
        }
    });
});