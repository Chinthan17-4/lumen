import admin, { db } from '../config/firebase.js';

// @desc    Log daily mood
// @route   POST /api/mood
// @access  Private
const logMood = async (req, res, next) => {
  try {
    const { mood } = req.body;

    if (!mood) {
      res.status(400);
      throw new Error('Please provide a mood');
    }

    const newMood = {
      userId: req.user._id,
      mood,
      date: new Date().toISOString(),
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    };

    const docRef = await db.collection('moods').add(newMood);

    res.status(201).json({ _id: docRef.id, ...newMood });
  } catch (error) {
    next(error);
  }
};

// @desc    Get mood history
// @route   GET /api/mood/history
// @access  Private
const getMoodHistory = async (req, res, next) => {
  try {
    const snapshot = await db.collection('moods')
      .where('userId', '==', req.user._id)
      .orderBy('date', 'desc')
      .get();

    const moods = [];
    snapshot.forEach(doc => {
      moods.push({ _id: doc.id, ...doc.data() });
    });

    res.status(200).json(moods);
  } catch (error) {
    next(error);
  }
};

export { logMood, getMoodHistory };
