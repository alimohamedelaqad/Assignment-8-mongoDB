const express = require('express');
const router = express.Router();
const collectionController = require('../controllers/collectionController');

router.post('/collection/books', collectionController.createBooksCollection);
router.post('/collection/authors', collectionController.createAuthorsImplicit);
router.post('/collection/logs/capped', collectionController.createLogsCapped);
router.post('/collection/books/index', collectionController.createBooksIndex);

module.exports = router;
