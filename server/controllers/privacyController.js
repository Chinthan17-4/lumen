import { db } from '../config/firebase.js';

// @desc    Toggle privacy mode
// @route   POST /api/privacy/toggle
// @access  Private
const togglePrivacy = async (req, res, next) => {
  try {
    const userRef = db.collection('users').doc(req.user._id);
    const userDoc = await userRef.get();

    if (userDoc.exists) {
      const currentMode = userDoc.data().privacyMode || false;
      await userRef.update({ privacyMode: !currentMode });
      
      const updatedDoc = await userRef.get();
      res.status(200).json({ privacyMode: updatedDoc.data().privacyMode });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete all user data
// @route   DELETE /api/privacy/delete
// @access  Private
const deleteUserData = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Delete chats
    await db.collection('chats').doc(userId).delete();

    // Delete moods
    const moodsSnapshot = await db.collection('moods').where('userId', '==', userId).get();
    const batch = db.batch();
    moodsSnapshot.forEach((doc) => {
      batch.delete(doc.ref);
    });
    
    // Delete SOS
    const sosSnapshot = await db.collection('sos').where('userId', '==', userId).get();
    sosSnapshot.forEach((doc) => {
      batch.delete(doc.ref);
    });

    // Delete user
    const userRef = db.collection('users').doc(userId);
    batch.delete(userRef);

    // Commit all deletions
    await batch.commit();

    res.status(200).json({ message: 'User data completely deleted' });
  } catch (error) {
    next(error);
  }
};

export { togglePrivacy, deleteUserData };
