import admin, { db } from '../config/firebase.js';

// @desc    Trigger SOS event
// @route   POST /api/sos/trigger
// @access  Private
const triggerSOS = async (req, res, next) => {
  try {
    const newSOS = {
      userId: req.user._id,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    };

    // Log SOS event to Firestore
    const docRef = await db.collection('sos').add(newSOS);

    // Static helpline data (India-based)
    const helplines = [
      { name: "Vandrevala Foundation", phone: "9999 666 555" },
      { name: "AASRA", phone: "9820466726" },
      { name: "Kiran (Mental health helpline)", phone: "1800-599-0019" },
      { name: "National Emergency Number", phone: "112" }
    ];

    res.status(200).json({
      message: 'SOS triggered successfully',
      event: { _id: docRef.id, ...newSOS },
      helplines,
    });
  } catch (error) {
    next(error);
  }
};

export { triggerSOS };
