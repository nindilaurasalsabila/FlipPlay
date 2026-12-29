# FlipPlay - Frontend

FlipPlay adalah platform hiburan digital yang digunakan untuk menampilkan berbagai konten hiburan seperti film, series, anime, drama, manga, dan light novel.

Frontend FlipPlay dikembangkan menggunakan HTML, CSS, dan JavaScript serta terintegrasi dengan backend Laravel melalui REST API.

Frontend dan backend disimpan dalam dua repository GitHub yang terpisah.

## Teknologi yang Digunakan

- HTML
- CSS
- JavaScript
- Fetch API
- JWT Authentication
- Node.js dan npm
- dotenv
- Laravel REST API (Backend)

## Repository

**Frontend Repository:**

https://github.com/nindilaurasalsabila/FlipPlay

**Backend Repository:**

https://github.com/nindilaurasalsabila/FlipPlay-Laravel

Backend menggunakan Laravel sebagai REST API untuk menangani autentikasi, pengelolaan data media, dan fitur Creator Studio.

Dokumentasi endpoint API dapat dilihat pada file `docs/API_ENDPOINTS.md` di repository backend.

## Persyaratan

Sebelum menjalankan aplikasi, pastikan sudah menginstal:

- PHP dan Laravel untuk menjalankan backend.
- Node.js dan npm.
- Visual Studio Code.
- Ekstensi Live Server pada Visual Studio Code.
- Web browser.

## Instalasi dan Konfigurasi

### 1. Clone Repository Frontend

```bash
git clone https://github.com/nindilaurasalsabila/FlipPlay.git
```

Masuk ke folder proyek:

```bash
cd FlipPlay
```

### 2. Install Dependencies

Jalankan perintah:

```bash
npm install
```

### 3. Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

Pada Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Buka file `.env`, kemudian atur alamat backend API:

```env
API_BASE_URL=http://127.0.0.1:8001/api
```

Sesuaikan alamat tersebut dengan alamat backend Laravel yang sedang dijalankan.

File `.env` digunakan untuk menyimpan konfigurasi lokal dan tidak diunggah ke repository GitHub.

### 4. Generate Konfigurasi JavaScript

Jalankan perintah:

```bash
npm run generate-config
```

Perintah tersebut menjalankan script `scripts/generate-config.js` untuk membaca konfigurasi dari file `.env` dan menghasilkan file konfigurasi JavaScript yang digunakan oleh frontend.

### 5. Jalankan Backend

Clone dan jalankan repository backend secara terpisah.

Repository:

https://github.com/nindilaurasalsabila/FlipPlay-Laravel

Pastikan database sudah dikonfigurasi dan backend Laravel berjalan.

Contoh menjalankan backend:

```bash
php artisan serve --port=8001
```

### 6. Jalankan Frontend

Buka folder frontend menggunakan Visual Studio Code.

Jalankan file `src/index.html` menggunakan ekstensi Live Server.

Frontend dapat diakses melalui:

```text
http://localhost:5500
```

Pastikan backend dan frontend sama-sama berjalan agar fitur yang membutuhkan API dapat digunakan.

## Fitur Aplikasi

### 1. Autentikasi Pengguna

- Registrasi pengguna.
- Login pengguna.
- Autentikasi menggunakan JSON Web Token (JWT).
- Penyimpanan token autentikasi menggunakan Local Storage.
- Pengiriman token pada request API yang membutuhkan autentikasi.
- Logout pengguna.

### 2. Katalog Media

- Menampilkan daftar konten media.
- Mengambil data media dari backend melalui Fetch API.
- Menampilkan informasi konten kepada pengguna.

### 3. Role-Based User Interface

- Tampilan menu disesuaikan berdasarkan role pengguna.
- Menu Creator Studio hanya ditampilkan kepada pengguna dengan role Creator.
- Pengguna biasa tidak dapat mengakses fitur khusus Creator.

### 4. Creator Studio

- Menampilkan halaman khusus Creator.
- Mengelola konten media.
- Menambahkan konten media.
- Mengedit konten media.
- Menghapus konten media.
- Mengunggah poster menggunakan FormData.
- Menampilkan URL poster yang diperoleh dari backend.

### 5. Loading dan Error Handling

- Menampilkan indikator loading ketika proses pengambilan atau pengiriman data berlangsung.
- Menampilkan pesan kesalahan apabila request API gagal.
- Memberikan informasi kepada pengguna ketika proses tidak berhasil.

### 6. Integrasi REST API

Frontend berkomunikasi dengan backend Laravel menggunakan Fetch API.

Integrasi meliputi:
- Pengiriman request HTTP ke backend.
- Pengiriman data dalam format JSON.
- Pengiriman token JWT pada request yang membutuhkan autentikasi.
- Pengiriman file menggunakan FormData.
- Penerimaan dan pengolahan response dari backend.

## Struktur Proyek

```text
FlipPlay/
|-- src/
|   |-- index.html
|   |-- auth.html
|   |-- creator.html
|   |-- vibe-grid.html
|   |-- vibe-grid.js
|   |-- flipplay.css
|   |-- main.css
|   |-- output.css
|   |-- js/
|       |-- auth.js
|       |-- catalog.js
|       |-- config.js
|       |-- creator.js
|       |-- navbar.js
|-- scripts/
|   |-- generate-config.js
|-- .env.example
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- README.md
```
## Catatan

- Frontend dan backend merupakan dua repository yang berbeda.
- Frontend membutuhkan backend Laravel agar fitur yang terhubung dengan API dapat berjalan.
- Pastikan konfigurasi API pada file `.env` sesuai dengan alamat backend.
- Jangan mengunggah file `.env` yang berisi konfigurasi lokal atau informasi rahasia ke GitHub.
- File `src/js/config.js` dihasilkan melalui script konfigurasi dan digunakan oleh frontend.

## Pengembang

**Nindi Laura Salsabila**

Universitas Muhammadiyah Malang

Program Studi Informatika