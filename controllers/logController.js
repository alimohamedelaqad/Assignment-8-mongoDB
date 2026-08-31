const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

// 7) POST /logs -> insert a new log document
//    body: { "book_id": "<a books _id>", "action": "borrowed" }
exports.insertLog = async (req, res) => {
  try {
    const db = getDB();
    const { book_id, action } = req.body;

    const doc = {
      // stored as a real ObjectId so $lookup against books._id works directly
      book_id: ObjectId.isValid(book_id) ? new ObjectId(book_id) : book_id,
      action,
      createdAt: new Date(),
    };

    const result = await db.collection('logs').insertOne(doc);
    return res.status(201).json({ acknowledged: result.acknowledged, insertedId: result.insertedId });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
