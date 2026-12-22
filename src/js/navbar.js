
const authMenu = document.getElementById('authMenu');

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

function clearSession() {
    localStorage.removeItem('flipplay_token');
    localStorage.removeItem('flipplay_user');
}

function renderNavbar() {
    if (!authMenu) return;

    const token = localStorage.getItem('flipplay_token');
    const userData = localStorage.getItem('flipplay_user');

    if (!token || !userData) {
        authMenu.innerHTML = `
            <a href="./auth.html"
               class="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-5 py-3 rounded-xl">
                Login / Register
            </a>`;
        return;
    }

    let user;

    try {
        user = JSON.parse(userData);
    } catch (error) {
        clearSession();
        renderNavbar();
        return;
    }

    if (!user || !user.name || !user.role) {
        clearSession();
        renderNavbar();
        return;
    }

    authMenu.innerHTML = `
        <span class="text-sm text-slate-300">
            Halo, ${escapeHTML(user.name)} (${escapeHTML(user.role)})
        </span>

        ${user.role === 'creator' ? `
            <a href="./creator.html"
               class="bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold px-4 py-3 rounded-xl">
                Creator Studio
            </a>` : ''}

        <button id="logoutButton"
            type="button"
            class="bg-red-600 hover:bg-red-500 text-white text-sm font-bold px-4 py-3 rounded-xl">
            Logout
        </button>
    `;

    document.getElementById('logoutButton')
        .addEventListener('click', logout);
}

async function logout() {
    const token = localStorage.getItem('flipplay_token');
    const logoutButton = document.getElementById('logoutButton');

    if (logoutButton) {
        logoutButton.disabled = true;
        logoutButton.textContent = 'Sedang keluar...';
    }

    try {
        const response = await fetch(`${API_BASE_URL}/logout`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            console.error('Logout API gagal:', response.status);
        }

    } catch (error) {
        console.error('Logout API tidak dapat dihubungi:', error);

    } finally {
        clearSession();
        window.location.href = './index.html';
    }
}

renderNavbar();
