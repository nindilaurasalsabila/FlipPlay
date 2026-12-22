const token = localStorage.getItem('flipplay_token');

const creatorForm = document.getElementById('creatorForm');
const message = document.getElementById('message');
const mediaList = document.getElementById('mediaList');
const submitButton = document.getElementById('submitButton');

let editingId = null;
let isSubmitting = false;

function showMessage(text, success = false) {
    message.textContent = text;
    message.style.color = success ? '#4ade80' : '#f87171';
}

function getResponseData(result) {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result.data)) return result.data;
    if (Array.isArray(result.media)) return result.media;

    return [];
}

function getPosterUrl(poster) {
    if (!poster) return '';

    if (poster.startsWith('http://') || poster.startsWith('https://')) {
        return poster;
    }

    return `${API_ORIGIN}/${poster.replace(/^\/+/, '')}`;
}

function clearSession() {
    localStorage.removeItem('flipplay_token');
    localStorage.removeItem('flipplay_user');
}

function getErrorMessage(result, fallback) {
    if (result.errors) {
        return Object.values(result.errors).flat().join('\n');
    }

    return result.message || fallback;
}

async function checkCreatorAccess() {
    const currentToken = localStorage.getItem('flipplay_token');

    if (!currentToken) {
        window.location.replace('./auth.html');
        return false;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/me`, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${currentToken}`
            }
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error('Sesi login tidak valid.');
        }

        const user = result.user;

        if (!user || user.role !== 'creator') {
            alert('Maaf, hanya akun creator yang dapat membuka Creator Studio.');
            window.location.replace('./index.html');
            return false;
        }

        localStorage.setItem('flipplay_user', JSON.stringify(user));

        return true;

    } catch (error) {
        clearSession();
        alert('Silakan login kembali.');
        window.location.replace('./auth.html');
        return false;
    }
}

function resetForm() {
    creatorForm.reset();
    editingId = null;

    submitButton.textContent = 'Upload Konten';

    const cancelButton = document.getElementById('cancelEditButton');

    if (cancelButton) {
        cancelButton.remove();
    }

    showMessage('');
}

function addCancelButton() {
    if (document.getElementById('cancelEditButton')) return;

    const cancelButton = document.createElement('button');

    cancelButton.id = 'cancelEditButton';
    cancelButton.type = 'button';
    cancelButton.className = 'cancel-button';
    cancelButton.textContent = 'Batal Edit';

    cancelButton.addEventListener('click', resetForm);

    submitButton.insertAdjacentElement('afterend', cancelButton);
}

function startEdit(item) {
    editingId = item.id;

    document.getElementById('title').value = item.title || '';
    document.getElementById('type').value = item.type || '';
    document.getElementById('genre').value = item.genre || '';
    document.getElementById('description').value = item.description || '';

    document.getElementById('poster').value = '';

    submitButton.textContent = 'Simpan Perubahan';

    addCancelButton();

    showMessage(
        'Mode edit aktif. Pilih poster baru jika ingin mengganti poster.',
        true
    );

    creatorForm.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function createMediaCard(item) {
    const card = document.createElement('article');
    card.className = 'media-card';

    if (item.poster) {
        const image = document.createElement('img');

        image.className = 'media-poster';
        image.src = getPosterUrl(item.poster);
        image.alt = item.title || 'Poster konten';
        image.loading = 'lazy';

        image.onerror = () => {
            const placeholder = document.createElement('div');
            placeholder.className = 'media-poster-placeholder';
            placeholder.textContent = '🎬';
            image.replaceWith(placeholder);
        };

        card.appendChild(image);

    } else {
        const placeholder = document.createElement('div');

        placeholder.className = 'media-poster-placeholder';
        placeholder.textContent = '🎬';

        card.appendChild(placeholder);
    }

    const body = document.createElement('div');
    body.className = 'media-card-body';

    const title = document.createElement('h3');
    title.textContent = item.title || 'Tanpa judul';

    const meta = document.createElement('p');
    meta.className = 'media-meta';
    meta.textContent = `${item.type || '-'} • ${item.genre || '-'}`;

    const description = document.createElement('p');
    description.className = 'media-description';
    description.textContent =
        item.description || 'Belum ada deskripsi.';

    const actions = document.createElement('div');
    actions.className = 'media-actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'edit-button';
    editButton.textContent = 'Edit';

    editButton.addEventListener('click', () => {
        startEdit(item);
    });

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Hapus';

    deleteButton.addEventListener('click', () => {
        deleteMedia(item.id, deleteButton);
    });

    actions.append(editButton, deleteButton);
    body.append(title, meta, description, actions);

    card.appendChild(body);

    return card;
}

function renderMedia(items) {
    mediaList.innerHTML = '';

    if (!items.length) {
        mediaList.innerHTML = `
            <p class="empty-message">
                Belum ada konten. Silakan tambahkan konten baru.
            </p>
        `;
        return;
    }

    items.forEach(item => {
        mediaList.appendChild(createMediaCard(item));
    });
}

async function loadMedia() {
    mediaList.innerHTML = `
        <p class="empty-message">
            Memuat konten...
        </p>
    `;

    try {
        const currentToken = localStorage.getItem('flipplay_token');

        const response = await fetch(`${API_BASE_URL}/creator/media`, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${currentToken}`
            }
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                getErrorMessage(result, 'Gagal mengambil konten.')
            );
        }

        const items = getResponseData(result);

        renderMedia(items);

    } catch (error) {
        mediaList.innerHTML = '';

        const errorMessage = document.createElement('p');
        errorMessage.className = 'empty-message';
        errorMessage.style.color = '#f87171';
        errorMessage.textContent =
            error.message || 'Gagal memuat konten.';

        mediaList.appendChild(errorMessage);
    }
}

async function deleteMedia(id, button) {
    const confirmed = confirm('Yakin ingin menghapus konten ini?');

    if (!confirmed) return;

    const currentToken = localStorage.getItem('flipplay_token');

    button.disabled = true;
    button.textContent = 'Menghapus...';

    try {
        const response = await fetch(`${API_BASE_URL}/creator/media/${id}`, {
            method: 'DELETE',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${currentToken}`
            }
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                getErrorMessage(result, 'Gagal menghapus konten.')
            );
        }

        if (editingId === id) {
            resetForm();
        }

        showMessage('Konten berhasil dihapus.', true);

        await loadMedia();

    } catch (error) {
        alert(error.message || 'Terjadi kesalahan saat menghapus konten.');

        button.disabled = false;
        button.textContent = 'Hapus';
    }
}

creatorForm.addEventListener('submit', async event => {
    event.preventDefault();

    if (isSubmitting) return;

    const currentToken = localStorage.getItem('flipplay_token');

    if (!currentToken) {
        alert('Silakan login kembali.');
        window.location.replace('./auth.html');
        return;
    }

    const title = document.getElementById('title').value.trim();
    const type = document.getElementById('type').value;
    const genre = document.getElementById('genre').value;
    const description = document.getElementById('description').value.trim();
    const poster = document.getElementById('poster').files[0];

    if (!title || !type || !genre) {
        showMessage('Judul, jenis konten, dan genre wajib diisi.');
        return;
    }

    if (poster && !['image/jpeg', 'image/png', 'image/webp'].includes(poster.type)) {
        showMessage('Poster harus berformat JPG, PNG, atau WEBP.');
        return;
    }

    if (poster && poster.size > 2 * 1024 * 1024) {
        showMessage('Ukuran poster maksimal 2 MB.');
        return;
    }

    const formData = new FormData();

    formData.append('title', title);
    formData.append('type', type);
    formData.append('genre', genre);
    formData.append('description', description);

    if (poster) {
        formData.append('poster', poster);
    }

    if (editingId !== null) {
        formData.append('_method', 'PUT');
    }

    const endpoint = editingId !== null
        ? `${API_BASE_URL}/creator/media/${editingId}`
        : `${API_BASE_URL}/creator/media`;

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = editingId !== null
        ? 'Menyimpan...'
        : 'Mengupload...';

    showMessage('Sedang mengirim data...', true);

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${currentToken}`
            },
            body: formData
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                getErrorMessage(result, 'Gagal menyimpan konten.')
            );
        }

        const successText = editingId !== null
            ? 'Konten berhasil diperbarui!'
            : 'Konten berhasil ditambahkan!';

        resetForm();
        showMessage(successText, true);

        await loadMedia();

    } catch (error) {
        showMessage(
            error.message || 'Terjadi kesalahan saat mengirim data.'
        );

    } finally {
        isSubmitting = false;
        submitButton.disabled = false;

        if (editingId === null) {
            submitButton.textContent = 'Upload Konten';
        } else {
            submitButton.textContent = 'Simpan Perubahan';
        }
    }
});

async function init() {
    const allowed = await checkCreatorAccess();

    if (!allowed) return;

    await loadMedia();
}

init();
