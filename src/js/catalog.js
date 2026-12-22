
function getPosterUrl(poster) {
    if (!poster) return '';

    if (poster.startsWith('http://') || poster.startsWith('https://')) {
        return poster;
    }

    return `${API_ORIGIN}/${poster.replace(/^\/+/, '')}`;
}

function showMediaDetail(item) {
    document.getElementById('mediaDetailModal')?.remove();

    const modal = document.createElement('div');
    modal.id = 'mediaDetailModal';

    const content = document.createElement('div');
    content.className = 'fp-modal-content';

    const close = document.createElement('button');
    close.className = 'fp-modal-close';
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Tutup');

    function closeModal() {
        modal.remove();
        document.removeEventListener('keydown', closeWithEscape);
    }

    function closeWithEscape(event) {
        if (event.key === 'Escape') closeModal();
    }

    close.addEventListener('click', closeModal);

    const layout = document.createElement('div');
    layout.className = 'fp-modal-layout';

    const posterContainer = document.createElement('div');
    posterContainer.className = 'fp-modal-poster-container';

    if (item.poster) {
        const image = document.createElement('img');
        image.src = getPosterUrl(item.poster);
        image.alt = item.title || 'Poster konten';
        image.className = 'fp-modal-poster';

        image.onerror = () => {
            image.remove();
            posterContainer.textContent = '🎬';
        };

        posterContainer.appendChild(image);
    } else {
        posterContainer.textContent = '🎬';
    }

    const information = document.createElement('div');
    information.className = 'fp-modal-information';

    const label = document.createElement('span');
    label.className = 'fp-modal-label';
    label.textContent = 'DETAIL KONTEN';

    const title = document.createElement('h2');
    title.className = 'fp-modal-title';
    title.textContent = item.title || 'Tanpa judul';

    const category = document.createElement('p');
    category.className = 'fp-modal-category';
    category.textContent = `${item.type || '-'} • ${item.genre || '-'}`;

    const heading = document.createElement('h3');
    heading.className = 'fp-modal-heading';
    heading.textContent = 'Tentang Konten';

    const description = document.createElement('p');
    description.className = 'fp-modal-description';
    description.textContent = item.description || 'Belum ada deskripsi.';

    information.append(label, title, category, heading, description);
    layout.append(posterContainer, information);

    content.append(close, layout);
    modal.appendChild(content);
    document.body.appendChild(modal);

    modal.addEventListener('click', event => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', closeWithEscape);
}

function createMediaCard(item) {
    const card = document.createElement('article');
    card.className = 'fp-card';

    const poster = document.createElement('div');
    poster.className = 'fp-poster';

    if (item.poster) {
        const image = document.createElement('img');
        image.src = getPosterUrl(item.poster);
        image.alt = item.title || 'Poster konten';
        image.loading = 'lazy';

        image.onerror = () => {
            poster.innerHTML = '<div class="fp-poster-placeholder">🎬</div>';
        };

        poster.appendChild(image);
    } else {
        poster.innerHTML = '<div class="fp-poster-placeholder">🎬</div>';
    }

    const body = document.createElement('div');
    body.className = 'fp-card-body';

    const type = document.createElement('span');
    type.className = 'fp-type';
    type.textContent = item.type || 'Konten';

    const title = document.createElement('h3');
    title.className = 'fp-title';
    title.textContent = item.title || 'Tanpa judul';

    const genre = document.createElement('p');
    genre.className = 'fp-genre';
    genre.textContent = item.genre || 'Genre tidak tersedia';

    const description = document.createElement('p');
    description.className = 'fp-description';
    description.textContent =
        item.description || 'Belum ada deskripsi konten.';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'fp-detail-button';
    button.textContent = 'Lihat Detail';
    button.addEventListener('click', () => showMediaDetail(item));

    body.append(type, title, genre, description, button);
    card.append(poster, body);

    return card;
}

async function loadCreatorCatalog() {
    const catalog = document.getElementById('creatorCatalog');

    if (!catalog) return;

    catalog.innerHTML =
        '<div class="fp-loading">Memuat konten FlipPlay...</div>';

    try {
        const response = await fetch(`${API_BASE_URL}/media`, {
            method: 'GET',
            headers: {
                Accept: 'application/json'
            }
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                result.message || `Gagal mengambil konten (${response.status}).`
            );
        }

        let items = result.data ?? result.media ?? result;

        if (items && !Array.isArray(items) && Array.isArray(items.data)) {
            items = items.data;
        }

        if (!Array.isArray(items) || items.length === 0) {
            catalog.innerHTML =
                '<div class="fp-loading">Belum ada konten yang tersedia.</div>';
            return;
        }

        catalog.innerHTML = '';

        items.forEach(item => {
            catalog.appendChild(createMediaCard(item));
        });

    } catch (error) {
        catalog.innerHTML = '';

        const message = document.createElement('div');
        message.className = 'fp-loading fp-error';
        message.textContent =
            error.message || 'Terjadi kesalahan saat memuat konten.';

        catalog.appendChild(message);
    }
}

document.addEventListener('DOMContentLoaded', loadCreatorCatalog);
