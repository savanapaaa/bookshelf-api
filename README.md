# Bookshelf API

Bookshelf API adalah REST API sederhana untuk mengelola koleksi buku. API ini dibangun menggunakan Node.js dengan framework Hapi.js dan menyediakan operasi CRUD (Create, Read, Update, Delete) untuk data buku.

## Fitur

- ✅ Menambah buku baru
- ✅ Menampilkan semua buku
- ✅ Menampilkan detail buku berdasarkan ID
- ✅ Mengubah data buku
- ✅ Menghapus buku
- ✅ CORS support
- ✅ ESLint untuk code quality

## Teknologi yang Digunakan

- **Node.js** - Runtime environment
- **Hapi.js** - Web framework
- **nanoid** - ID generator
- **ESLint** - Code linting
- **Nodemon** - Development server (auto-reload)

## Prasyarat

Pastikan Anda telah menginstall:
- Node.js (versi 14 atau lebih baru)
- npm (Node Package Manager)

## Instalasi

1. Clone repository ini:
```bash
git clone https://github.com/username/bookshelf-api.git
cd bookshelf-api
```

2. Install dependencies:
```bash
npm install
```

## Menjalankan Aplikasi

### Mode Production
```bash
npm start
```

### Mode Development (dengan auto-reload)
```bash
npm run start-dev
```

Server akan berjalan di `http://localhost:9000`

## API Endpoints

### 1. Menambah Buku
- **Method**: `POST`
- **URL**: `/books`
- **Body** (JSON):
```json
{
  "name": "Nama Buku",
  "year": 2023,
  "author": "Nama Penulis",
  "summary": "Ringkasan buku",
  "publisher": "Nama Penerbit",
  "pageCount": 300,
  "readPage": 150,
  "reading": true
}
```

### 2. Mendapatkan Semua Buku
- **Method**: `GET`
- **URL**: `/books`
- **Query Parameters** (opsional):
  - `name`: Filter berdasarkan nama buku
  - `reading`: Filter buku yang sedang dibaca (0/1)
  - `finished`: Filter buku yang sudah selesai dibaca (0/1)

### 3. Mendapatkan Detail Buku
- **Method**: `GET`
- **URL**: `/books/{bookId}`

### 4. Mengubah Data Buku
- **Method**: `PUT`
- **URL**: `/books/{bookId}`
- **Body**: Same as POST request

### 5. Menghapus Buku
- **Method**: `DELETE`
- **URL**: `/books/{bookId}`

## Contoh Response

### Success Response (GET /books)
```json
{
  "status": "success",
  "data": {
    "books": [
      {
        "id": "book-id",
        "name": "Nama Buku",
        "publisher": "Nama Penerbit"
      }
    ]
  }
}
```

### Error Response
```json
{
  "status": "fail",
  "message": "Pesan error"
}
```

## Development

### Setup Git (Untuk Upload ke GitHub)
1. Inisialisasi Git repository:
```bash
git init
```

2. Tambahkan semua file:
```bash
git add .
```

3. Commit pertama:
```bash
git commit -m "Initial commit: Bookshelf API project"
```

4. Hubungkan dengan GitHub repository:
```bash
git remote add origin https://github.com/username/bookshelf-api.git
git branch -M main
git push -u origin main
```

### Linting
Untuk memeriksa kualitas kode:
```bash
npm run lint
```

### Struktur Folder
```
bookshelf-api/
├── src/
│   ├── books.js      # Data storage
│   ├── handler.js    # Request handlers
│   ├── routes.js     # Route definitions
│   └── server.js     # Server configuration
├── package.json
├── eslint.config.mjs
└── README.md
```

## Testing

Anda dapat menggunakan tools seperti Postman, Insomnia, atau curl untuk testing API:

### Contoh menggunakan curl:

```bash
# Menambah buku baru
curl -X POST http://localhost:9000/books \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Belajar Node.js",
    "year": 2023,
    "author": "John Doe",
    "summary": "Buku untuk belajar Node.js",
    "publisher": "Tech Publisher",
    "pageCount": 250,
    "readPage": 0,
    "reading": false
  }'

# Mendapatkan semua buku
curl http://localhost:9000/books

# Mendapatkan buku berdasarkan ID
curl http://localhost:9000/books/{bookId}
```

## Kontribusi

1. Fork repository ini
2. Buat feature branch (`git checkout -b feature/nama-fitur`)
3. Commit perubahan (`git commit -am 'Menambah fitur baru'`)
4. Push ke branch (`git push origin feature/nama-fitur`)
5. Buat Pull Request

## Lisensi

Proyek ini menggunakan lisensi ISC.

## Author

Dibuat sebagai bagian dari pembelajaran Node.js dan REST API development.
