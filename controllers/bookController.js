const { getDB } = require('../config/db');

// 5) POST /books -> insert one document
exports.insertOne = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('books').insertOne(req.body);
    return res.status(201).json({ acknowledged: result.acknowledged, insertedId: result.insertedId });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 6) POST /books/batch -> insert multiple documents (at least 3)
exports.insertMany = async (req, res) => {
  try {
    const db = getDB();
    const books = Array.isArray(req.body) ? req.body : req.body.books;
    const result = await db.collection('books').insertMany(books);
    return res.status(201).json({ acknowledged: result.acknowledged, insertedIds: result.insertedIds });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 8) PATCH /books/:title -> update the year field for a book found by title
exports.updateYearByTitle = async (req, res) => {
  try {
    const db = getDB();
    const { title } = req.params;
    const { year } = req.body;

    const result = await db.collection('books').updateOne(
      { title },
      { $set: { year } }
    );

    return res.status(200).json({
      acknowledged: result.acknowledged,
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 9) GET /books/title?title= -> find a book by exact title
exports.findByTitle = async (req, res) => {
  try {
    const db = getDB();
    const { title } = req.query;
    const book = await db.collection('books').findOne({ title });

    if (!book) return res.status(404).json({ message: 'no book found' });
    return res.status(200).json(book);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 10) GET /books/year?from=&to= -> find books published within a year range
exports.findByYearRange = async (req, res) => {
  try {
    const db = getDB();
    const { from, to } = req.query;
    const books = await db
      .collection('books')
      .find({ year: { $gte: Number(from), $lte: Number(to) } })
      .toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 11) GET /books/genre?genre= -> find books whose genres array includes the given genre
exports.findByGenre = async (req, res) => {
  try {
    const db = getDB();
    const { genre } = req.query;
    const books = await db.collection('books').find({ genres: genre }).toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 12) GET /books/skip-limit -> skip 2, take next 3, sorted by year descending
exports.skipLimit = async (req, res) => {
  try {
    const db = getDB();
    const skip = Number(req.query.skip) || 2;
    const limit = Number(req.query.limit) || 3;

    const books = await db
      .collection('books')
      .find({})
      .sort({ year: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 13) GET /books/year-integer -> find books where "year" is stored as a BSON integer
exports.findYearIsInteger = async (req, res) => {
  try {
    const db = getDB();
    const books = await db.collection('books').find({ year: { $type: 'int' } }).toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 14) GET /books/exclude-genres -> genres array does NOT include Horror or Science Fiction
exports.excludeGenres = async (req, res) => {
  try {
    const db = getDB();
    const books = await db
      .collection('books')
      .find({ genres: { $nin: ['Horror', 'Science Fiction'] } })
      .toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 15) DELETE /books/before-year?year= -> delete all books published before the given year
exports.deleteBeforeYear = async (req, res) => {
  try {
    const db = getDB();
    const { year } = req.query;
    const result = await db.collection('books').deleteMany({ year: { $lt: Number(year) } });
    return res.status(200).json({ acknowledged: result.acknowledged, deletedCount: result.deletedCount });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 16) GET /books/aggregate1 -> filter year > 2000, sort by year descending
exports.aggregate1 = async (req, res) => {
  try {
    const db = getDB();
    const books = await db
      .collection('books')
      .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
      .toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 17) GET /books/aggregate2 -> year > 2000, only title/author/year fields
exports.aggregate2 = async (req, res) => {
  try {
    const db = getDB();
    const books = await db
      .collection('books')
      .aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
      ])
      .toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 18) GET /books/aggregate3 -> break the genres array into separate documents
exports.aggregate3 = async (req, res) => {
  try {
    const db = getDB();
    const books = await db
      .collection('books')
      .aggregate([
        { $unwind: '$genres' },
        { $project: { _id: 0, title: 1, genres: 1 } },
      ])
      .toArray();
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 19) GET /books/aggregate4 -> join logs with books via $lookup
exports.aggregate4 = async (req, res) => {
  try {
    const db = getDB();
    const logs = await db
      .collection('logs')
      .aggregate([
        {
          $lookup: {
            from: 'books',
            localField: 'book_id',
            foreignField: '_id',
            as: 'book_details',
          },
        },
        {
          $project: {
            _id: 0,
            action: 1,
            'book_details.title': 1,
            'book_details.author': 1,
            'book_details.year': 1,
          },
        },
      ])
      .toArray();
    return res.status(200).json(logs);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
