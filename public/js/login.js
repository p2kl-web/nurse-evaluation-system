async function login() {
    const email = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value;
    if (!email || !password) {
        alert("Please enter your username/email and password");
        return;
    }
    const res = await fetch("/login", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password: md5(password) }),
    });
    const data = await res.json().catch(() => ({ ok: false }));
    if (data.ok) {
        window.location = data.redirect;
    } else if (data.error === "NoWard") {
        alert("Your account has not been assigned to a ward yet. Please contact the admin.");
    } else {
        alert("Wrong username or password");
    }
}

document.querySelector(".login").addEventListener('click', login);
document.getElementById("password").addEventListener('keydown', e => {
    if (e.key === 'Enter') login();
});
document.querySelector(".button0").addEventListener('click', () => {
    window.location = "register.html";
});

// "Forgot Password" and "Admin contact": passwords are reset by the admin
(async () => {
    const { email } = await fetch('/api/contact').then(r => r.json()).catch(() => ({ email: '' }));
    const contact = document.querySelector('.admin-contact');
    if (email) {
        contact.href = `mailto:${email}`;
        contact.textContent = `Admin contact: ${email}`;
    } else {
        contact.addEventListener('click', e => {
            e.preventDefault();
            alert('Please contact the nursing department admin.');
        });
    }
    document.querySelector('.forgot').addEventListener('click', e => {
        e.preventDefault();
        alert('Forgot your password? Ask the admin to set a new one for you'
            + (email ? ` (${email}).` : '.'));
    });
})();
