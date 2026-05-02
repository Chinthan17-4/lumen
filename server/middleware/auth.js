import jwt from 'jsonwebtoken';
import { db } from '../config/firebase.js';

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token using Firestore
      const userDoc = await db.collection('users').doc(decoded.id).get();

      if (!userDoc.exists) {
        res.status(401);
        throw new Error('Not authorized, user not found');
      }

      req.user = { _id: userDoc.id, ...userDoc.data() };

      next();
    } catch (error) {
      console.error(error);
      res.status(401);
      next(new Error('Not authorized, token failed'));
    }
  } else {
    res.status(401);
    next(new Error('Not authorized, no token'));
  }
};

export { protect };
