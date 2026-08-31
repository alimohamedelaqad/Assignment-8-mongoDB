const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.post('/books', bookController.insertOne);
router.post('/books/batch', bookController.insertMany);

router.get('/books/title', bookController.findByTitle);
router.get('/books/year', bookController.findByYearRange);
router.get('/books/genre', bookController.findByGenre);
router.get('/books/skip-limit', bookController.skipLimit);
router.get('/books/year-integer', bookController.findYearIsInteger);
router.get('/books/exclude-genres', bookController.excludeGenres);

router.delete('/books/before-year', bookController.deleteBeforeYear);

router.get('/books/aggregate1', bookController.aggregate1);
router.get('/books/aggregate2', bookController.aggregate2);
router.get('/books/aggregate3', bookController.aggregate3);
router.get('/books/aggregate4', bookController.aggregate4);

router.patch('/books/:title', bookController.updateYearByTitle);

module.exports = router;
