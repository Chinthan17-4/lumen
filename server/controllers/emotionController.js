// @desc    Analyze emotion from text (local fallback if OpenAI key not set)
// @route   POST /api/emotion/analyze
// @access  Private
const analyzeEmotion = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text) {
      res.status(400);
      throw new Error('Please provide text to analyze');
    }

    // Local keyword-based emotion detection (works without OpenAI key)
    const lower = text.toLowerCase();
    let emotion = 'neutral';

    if (lower.match(/(happy|joy|great|wonderful|amazing|love|excited|fantastic|awesome|good|glad|pleased)/)) {
      emotion = 'happy';
    } else if (lower.match(/(sad|depressed|unhappy|cry|down|miserable|hopeless|lonely|grief|heartbroken)/)) {
      emotion = 'sad';
    } else if (lower.match(/(anxious|nervous|worried|panic|stress|scared|fear|dread|overwhelmed)/)) {
      emotion = 'anxious';
    } else if (lower.match(/(angry|mad|furious|annoyed|frustrated|rage|irritated|hate)/)) {
      emotion = 'angry';
    } else if (lower.match(/(confused|lost|unsure|uncertain|puzzled|overwhelmed)/)) {
      emotion = 'confused';
    } else if (lower.match(/(tired|exhausted|sleepy|fatigued|drained)/)) {
      emotion = 'tired';
    }

    // Upgrade to OpenAI if key is available
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
      try {
        const { OpenAI } = await import('openai');
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: "Analyze the emotion in the following text and return exactly one word: happy, sad, anxious, angry, neutral, excited, confused, or tired." },
            { role: "user", content: text }
          ],
          max_tokens: 10,
          temperature: 0.3,
        });
        emotion = completion.choices[0].message.content.trim().toLowerCase().replace(/[^a-zA-Z]/g, '');
      } catch (aiErr) {
        console.warn('OpenAI unavailable, using local detection:', aiErr.message);
      }
    }

    res.status(200).json({ emotion });
  } catch (error) {
    next(error);
  }
};

export { analyzeEmotion };
