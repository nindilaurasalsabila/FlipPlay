const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '../.env');

if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
}

const apiBaseUrl = process.env.API_BASE_URL;

if (!apiBaseUrl) {
    console.error('API_BASE_URL belum diatur!');
    process.exit(1);
}

const outputPath = path.resolve(__dirname, '../src/js/config.js');

const config = `const API_BASE_URL = '${apiBaseUrl.replace(/'/g, "\\'")}';
const API_ORIGIN = new URL(API_BASE_URL).origin;
`;

fs.writeFileSync(outputPath, config, 'utf8');

console.log('Konfigurasi berhasil dibuat:', outputPath);
console.log('API Base URL:', apiBaseUrl);