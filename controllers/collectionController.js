const { getDB } = require('../config/db');

// 1) POST /collection/books -> explicit collection with a validation rule
exports.createBooksCollection = async (req, res) => {
  try {
    const db = getDB();
    await db.createCollection('books', {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['title'],
          properties: {
            title: {
              bsonType: 'string',
              minLength: 1,
              description: 'title is required and must be a non-empty string',
            },
          },
        },
      },
    });
    return res.status(201).json({ ok: 1 });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 2) POST /collection/authors -> implicit collection
exports.createAuthorsImplicit = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('authors').insertOne(req.body);
    return res.status(201).json({ acknowledged: result.acknowledged, insertedId: result.insertedId });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 3) POST /collection/logs/capped -> capped collection, 1MB max size
exports.createLogsCapped = async (req, res) => {
  try {
    const db = getDB();
    await db.createCollection('logs', {
      capped: true,
      size: 1048576, // 1MB in bytes
    });
    return res.status(201).json({ ok: 1 });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// 4) POST /collection/books/index -> create an index on the "title" field
exports.createBooksIndex = async (req, res) => {
  try {
    const db = getDB();
    const indexName = await db.collection('books').createIndex({ title: 1 });
    return res.status(201).json(indexName); 
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
