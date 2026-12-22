\# FlipPlay - Frontend



FlipPlay adalah platform hiburan digital untuk menampilkan konten film, series, anime, drama, manga, dan light novel.



Frontend menggunakan HTML, CSS, dan JavaScript serta terhubung dengan backend Laravel REST API.



\## Teknologi

\- HTML

\- CSS

\- JavaScript

\- Fetch API

\- JWT Authentication

\- dotenv



\## Persyaratan

\- Node.js dan npm

\- Browser

\- Backend Laravel FlipPlay

\- Visual Studio Code dengan Live Server



\## Instalasi



1\. Masuk ke folder frontend.

2\. Install dependency:



&#x20;  ```bash

&#x20;  npm install

&#x20;  ```



3\. Salin `.env.example` menjadi `.env`.

4\. Atur alamat backend di file `.env`:



&#x20;  ```env

&#x20;  API\_BASE\_URL=http://127.0.0.1:8000/api

&#x20;  ```



5\. Generate konfigurasi API:



&#x20;  ```bash

&#x20;  npm run generate-config

&#x20;  ```



6\. Jalankan frontend menggunakan Live Server melalui `src/index.html`.



Frontend dapat diakses melalui `http://localhost:5500`.



\## Environment Configuration



Alamat API diatur melalui variabel `API\_BASE\_URL` pada file `.env`.



File `scripts/generate-config.js` membaca konfigurasi tersebut dan menghasilkan `src/js/config.js`.



Jika alamat backend berubah, perbarui `.env`, kemudian jalankan kembali:



```bash

npm run generate-config

```



File `.env` tidak disertakan dalam repository. Gunakan `.env.example` sebagai template.



\## Fitur

\- Registrasi dan login menggunakan JWT.

\- Penyimpanan token pada localStorage.

\- Logout.

\- Tampilan berdasarkan role user dan creator.

\- Katalog media.

\- Creator Studio.

\- Upload poster.

\- Loading state dan pesan error.

\- Integrasi dengan Laravel REST API.



\## Backend



Backend Laravel tersedia pada repository terpisah:



https://github.com/nindilaurasalsabila/FlipPlay-Laravel.git



Dokumentasi endpoint tersedia pada folder `docs/API\_ENDPOINTS.md` di repository backend.

