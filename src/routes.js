const {
    addNewBook,
    retrieveAllBooks,
    retrieveBookById,
    modifyBookById,
    removeBookById,
} = require('./handler');

const routes = [
    {
        method: 'POST',
        path: '/books',
        handler: addNewBook,
    },
    {
        method: 'GET',
        path: '/books',
        handler: retrieveAllBooks,
    },
    {
        method: 'GET',
        path: '/books/{bookId}',
        handler: retrieveBookById,
    },
    {
        method: 'PUT',
        path: '/books/{bookId}',
        handler: modifyBookById,
    },
    {
        method: 'DELETE',
        path: '/books/{bookId}',
        handler: removeBookById,
    },
];

module.exports = routes;