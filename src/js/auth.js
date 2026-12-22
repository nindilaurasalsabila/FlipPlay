
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');
const loading = document.getElementById('loading');

function showMessage(text, success = false) {
    message.textContent = text;
    message.className = success
        ? 'mt-5 text-sm text-center text-green-400'
        : 'mt-5 text-sm text-center text-red-400';
}

function setLoading(status) {
    loading.classList.toggle('hidden', !status);

    document.querySelectorAll(
        '#loginForm button, #registerForm button'
    ).forEach(button => {
        button.disabled = status;
    });
}

function switchTab(tab) {
    const isLogin = tab === 'login';

    loginForm.classList.toggle('hidden', !isLogin);
    registerForm.classList.toggle('hidden', isLogin);

    loginTab.className = isLogin
        ? 'flex-1 bg-indigo-600 p-3 rounded-xl'
        : 'flex-1 bg-slate-800 p-3 rounded-xl';

    registerTab.className = !isLogin
        ? 'flex-1 bg-violet-600 p-3 rounded-xl'
        : 'flex-1 bg-slate-800 p-3 rounded-xl';

    showMessage('');
}

loginTab.addEventListener('click', () => switchTab('login'));
registerTab.addEventListener('click', () => switchTab('register'));

async function sendRequest(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(data)
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        const errors = result.errors
            ? Object.values(result.errors).flat().join(', ')
            : result.message || `Permintaan gagal (${response.status})`;

        throw new Error(errors);
    }

    return result;
}

function saveSession(result) {
    const token = result.token;
    const user = result.user;

    if (!token || !user) {
        throw new Error('Respons autentikasi tidak lengkap.');
    }

    localStorage.setItem('flipplay_token', token);
    localStorage.setItem('flipplay_user', JSON.stringify(user));
}

async function handleAuth(endpoint, data, successMessage) {
    setLoading(true);
    showMessage('');

    try {
        const result = await sendRequest(endpoint, data);

        saveSession(result);

        showMessage(successMessage, true);

        window.location.href = './index.html';

    } catch (error) {
        showMessage(error.message || 'Terjadi kesalahan.');
    } finally {
        setLoading(false);
    }
}

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    await handleAuth('login', {
        email: document.getElementById('loginEmail').value.trim(),
        password: document.getElementById('loginPassword').value
    }, 'Login berhasil!');
});

registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    await handleAuth('register', {
        name: document.getElementById('registerName').value.trim(),
        email: document.getElementById('registerEmail').value.trim(),
        password: document.getElementById('registerPassword').value
    }, 'Registrasi berhasil!');
});
