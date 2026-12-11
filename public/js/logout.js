// Shared logout handler: any element with class "logout" ends the session
document.querySelectorAll('.logout').forEach(el => {
    el.addEventListener('click', async e => {
        e.preventDefault();
        await fetch('/logout', { method: 'POST', credentials: 'include' });
        localStorage.removeItem('nurse');
        localStorage.removeItem('test');
        localStorage.removeItem('ward');
        localStorage.removeItem('lastResult');
        window.location = '/login.html';
    });
});
