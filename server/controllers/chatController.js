import admin, { db } from '../config/firebase.js';

// Fallback empathetic responses when OpenAI is not configured
const fallbackReplies = [
  "I hear you. Take a slow breath with me — in for 4, hold for 2, out for 4. You're not alone.",
  "That sounds really heavy. Your feelings are completely valid. What would feel most supportive right now?",
  "Thank you for sharing that with me. I'm here, 100% private, 100% safe. What's weighing on you most?",
  "It takes courage to share how you feel. Let's take this one step at a time. What happened today?",
  "I'm with you. Sometimes just saying it out loud helps. Would you like to try a quick breathing exercise?",
];

const detectMood = (text) => {
  const lower = text.toLowerCase();
  if (lower.match(/(sad|depressed|unhappy|cry|down|hopeless|lonely)/)) return 'sad';
  if (lower.match(/(anxious|nervous|worried|panic|stress|scared|overwhelmed)/)) return 'anxious';
  if (lower.match(/(angry|mad|furious|annoyed|frustrated|rage)/)) return 'angry';
  if (lower.match(/(happy|joy|great|good|awesome|excited|love)/)) return 'happy';
  return 'neutral';
};

// @desc    Process AI chat message
// @route   POST /api/chat
// @access  Private
const processChat = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message) {
      res.status(400);
      throw new Error('Please provide a message');
    }

    const userRef = db.collection('users').doc(req.user._id);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      res.status(404);
      throw new Error('User not found');
    }

    const user = userDoc.data();
    const detectedMood = detectMood(message);
    let aiResponse;

    // Use OpenAI if available, else use fallback replies
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
      try {
        const { OpenAI } = await import('openai');
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: "You are Lumen, a highly empathetic and supportive Mental Health AI Companion. Provide short (2-3 sentences), warm, comforting, and helpful responses. Never give medical advice. Be conversational and human." },
            { role: "user", content: message }
          ],
          max_tokens: 150,
          temperature: 0.8,
        });
        aiResponse = completion.choices[0].message.content;
      } catch (aiErr) {
        console.warn('OpenAI unavailable, using fallback:', aiErr.message);
        aiResponse = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      }
    } else {
      aiResponse = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
    }

    // Save chat history if privacy mode is OFF
    if (!user.privacyMode) {
      const chatRef = db.collection('chats').doc(req.user._id);
      const chatDoc = await chatRef.get();

      let messages = [];
      if (chatDoc.exists) {
        messages = chatDoc.data().messages || [];
      }

      messages.push({ text: message, role: 'user', mood: detectedMood, timestamp: new Date().toISOString() });
      messages.push({ text: aiResponse, role: 'ai', timestamp: new Date().toISOString() });

      // Keep max 100 messages per user
      if (messages.length > 100) messages = messages.slice(-100);

      await chatRef.set({
        userId: req.user._id,
        messages,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }

    res.status(200).json({ reply: aiResponse, detectedMood });
  } catch (error) {
    next(error);
  }
};

export { processChat };
