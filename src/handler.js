const { nanoid } = require('nanoid');
const booksCollection = require('./books');

// Adding a new book
const addNewBook = (request, h) => {
    const {
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading
    } = request.payload;

    const id = nanoid(16);
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;
    const finished = (pageCount === readPage);

    const newBook = {
        id,
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        finished,
        reading,
        insertedAt,
        updatedAt,
    };

    // Validation: Name is required
    if (!name) {
        const response = h.response({
            status: 'fail',
            message: 'Gagal menambahkan buku. Mohon isi nama buku'
        });
        response.code(400);
        return response;
    }

    // Validation: readPage cannot exceed pageCount
    if (readPage > pageCount) {
        const response = h.response({
            status: 'fail',
            message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
        });
        response.code(400);
        return response;
    }

    booksCollection.push(newBook);

    const isSuccess = booksCollection.some((book) => book.id === id);

    if (isSuccess) {
        const response = h.response({
            status: 'success',
            message: 'Buku berhasil ditambahkan',
            data: {
                'bookId' : id
            },
        });
        response.code(201);
        return response;
    }
};

// Retrieving all books
const retrieveAllBooks = (request, h) => {
    const { name, reading, isFinished } = request.query;

    let filteredBooks = booksCollection;

    if (name !== undefined) {
        filteredBooks = booksCollection.filter((book) => book.name.toLowerCase().includes(name.toLowerCase()));
    } else if (reading !== undefined) {
        filteredBooks = booksCollection.filter((book) => book.reading === !!Number(reading));
    } else if (isFinished !== undefined) {
        filteredBooks = booksCollection.filter((book) => book.isFinished === !!Number(isFinished));
    }

    const response = h.response({
        status: 'success',
        data: {
            books: filteredBooks.map((book) => ({
                id: book.id,
                name: book.name,
                publisher: book.publisher,
            })),
        },
    });
    response.code(200);
    return response;
};

// Retrieving a book by ID
const retrieveBookById = (request, h) => {
    const { bookId } = request.params;

    const book = booksCollection.find((book) => book.id === bookId);

    if (book) {
        const response = h.response({
            status: 'success',
            data: {
                book,
            },
        });
        response.code(200);
        return response;
    }

    const response = h.response({
        status: 'fail',
        message: 'Buku tidak ditemukan'
    });
    response.code(404);
    return response;
};

// Updating a book by ID
const modifyBookById = (request, h) => {
    const { bookId } = request.params;
    const {
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading
    } = request.payload;
    const updatedAt = new Date().toISOString();

    if (!name) {
        const response = h.response({
            status: 'fail',
            message: 'Gagal memperbarui buku. Mohon isi nama buku'
        });
        response.code(400);
        return response;
    }

    if (readPage > pageCount) {
        const response = h.response({
            status: 'fail',
            message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount'
        });
        response.code(400);
        return response;
    }

    const index = booksCollection.findIndex((book) => book.id === bookId);

    if (index !== -1) {
        booksCollection[index] = {
            ...booksCollection[index],
            name,
            year,
            author,
            summary,
            publisher,
            pageCount,
            readPage,
            reading,
            updatedAt,
        };

        const response = h.response({
            status: 'success',
            message: 'Buku berhasil diperbarui',
            data: booksCollection
        });
        response.code(200);
        return response;
    }

    const response = h.response({
        status: 'fail',
        message: 'Gagal memperbarui buku. Id tidak ditemukan',
    });
    response.code(404);
    return response;
};

// Deleting a book by ID
const removeBookById = (request, h) => {
    const { bookId } = request.params;

    const index = booksCollection.findIndex((book) => book.id === bookId);

    if (index !== -1) {
        booksCollection.splice(index, 1);
        const response = h.response({
            status: 'success',
            message: 'Buku berhasil dihapus',
        });
        response.code(200);
        return response;
    }

    const response = h.response({
        status: 'fail',
        message: 'Buku gagal dihapus. Id tidak ditemukan',
    });
    response.code(404);
    return response;
};

module.exports = {
    addNewBook,
    retrieveAllBooks,
    retrieveBookById,
    modifyBookById,
    removeBookById,
};
