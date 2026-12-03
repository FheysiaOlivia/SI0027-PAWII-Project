Proyek Mandiri - Pengembangan Aplikasi Web II
Nama: Fheysia Olivia Calista Wulandari

NIM: 2428240025

Tech Stack
Frontend: React (Vite), React Router DOM, Axios
Backend: Node.js, Express.js, Mongoose, JSON Web Token (JWT)
Database: MongoDB Atlas

Fitur Utama
Autentikasi Admin menggunakan JWT (POST /auth/login)
CRUD penuh untuk data Mahasiswa (Tambah, Lihat, Cari, Edit, Hapus dengan konfirmasi)
CRUD penuh untuk data Program Studi (Tambah, Lihat, Cari, Edit, Hapus dengan konfirmasi)
Proteksi endpoint mutasi (POST, PUT, DELETE) dengan middleware JWT serta validasi input di sisi klien dan server

Cara Menjalankan Project
1. Menjalankan Backend
Masuk ke folder backend menggunakan perintah cd backend
Install dependensi menggunakan perintah npm install
Salin file .env.example menjadi .env, lalu sesuaikan nilai MONGODB_URI, JWT_SECRET, dan PORT
Jalankan server backend menggunakan perintah npm start (server berjalan di http://localhost:3000)

2. Menjalankan Frontend
Buka terminal baru dan masuk ke folder frontend menggunakan perintah cd frontend
Install dependensi menggunakan perintah npm install
Salin file .env.example menjadi .env, pastikan berisi VITE_API_BASE_URL=http://localhost:3000
Jalankan aplikasi frontend menggunakan perintah npm run dev
Buka aplikasi di browser melalui alamat yang tampil  (http://localhost:5173)

akun : admin password : password123