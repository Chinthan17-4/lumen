import admin, { db } from '../config/firebase.js';
import jwt from 'jsonwebtoken';

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Auth user & get token
// @route   POST /api/user/auth
// @access  Public
const authUser = async (req, res, next) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      res.status(400);
      throw new Error('Please provide an idToken');
    }

    // Verify Firebase ID token
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { uid, name, email, picture } = decodedToken;

    // Check if user exists in DB
    const userRef = db.collection('users').doc(uid);
    const userDoc = await userRef.get();

    let user;

    if (!userDoc.exists) {
      // Create user if not exists
      user = {
        uid,
        name: name || email.split('@')[0],
        email,
        photo: picture || '',
        gender: '',
        moodBaseline: '',
        privacyMode: false,
        preferences: {
          theme: 'light',
          accentColor: '#000000',
          layoutType: 'default'
        },
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      };
      await userRef.set(user);
      user._id = uid;
    } else {
      user = { _id: uid, ...userDoc.data() };
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      photo: user.photo,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Onboard user (save gender, moodBaseline)
// @route   POST /api/user/onboarding
// @access  Private
const onboardUser = async (req, res, next) => {
  try {
    const { gender, moodBaseline } = req.body;
    const userRef = db.collection('users').doc(req.user._id);
    const userDoc = await userRef.get();

    if (userDoc.exists) {
      const updateData = {};
      if (gender !== undefined) updateData.gender = gender;
      if (moodBaseline !== undefined) updateData.moodBaseline = moodBaseline;

      await userRef.update(updateData);
      const updatedDoc = await userRef.get();
      res.status(200).json({ _id: updatedDoc.id, ...updatedDoc.data() });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user preferences
// @route   GET /api/user/preferences
// @access  Private
const getUserPreferences = async (req, res, next) => {
  try {
    const userDoc = await db.collection('users').doc(req.user._id).get();

    if (userDoc.exists) {
      res.status(200).json(userDoc.data().preferences || {});
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update user preferences
// @route   POST /api/user/preferences
// @access  Private
const updateUserPreferences = async (req, res, next) => {
  try {
    const { theme, accentColor, layoutType } = req.body;
    const userRef = db.collection('users').doc(req.user._id);
    const userDoc = await userRef.get();

    if (userDoc.exists) {
      const currentPrefs = userDoc.data().preferences || {};
      const updatedPrefs = { ...currentPrefs };
      
      if (theme) updatedPrefs.theme = theme;
      if (accentColor) updatedPrefs.accentColor = accentColor;
      if (layoutType) updatedPrefs.layoutType = layoutType;

      await userRef.update({ preferences: updatedPrefs });
      res.status(200).json(updatedPrefs);
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

export {
  authUser,
  onboardUser,
  getUserPreferences,
  updateUserPreferences,
};
