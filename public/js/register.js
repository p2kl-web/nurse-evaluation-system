document.querySelector(".registerbox").addEventListener("submit", async e => {
    e.preventDefault();
    const Name = document.querySelector("#Name").value.trim();
    const email = document.querySelector("#Email").value.trim();
    const password = document.querySelector("#Password").value;
    const password2 = document.querySelector("#Password2").value;
    const ward = document.querySelector("#ward").value.trim();

    if (!Name || !email || !password) return alert("Please fill in name, email and password");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Please enter a valid email");
    if (password.length < 6) return alert("Password must be at least 6 characters");
    if (password !== password2) return alert("Passwords do not match");

    const res = await fetch("/register", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ Name, email, ward, password: md5(password) }),
    });
    const data = await res.json().catch(() => ({ ok: false, error: 'Server error' }));
    if (!data.ok) return alert(data.error || "Register failed");
    alert("Registered! Please wait for the admin to assign your ward.");
    window.location = "login.html";
});
