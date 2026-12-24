# বাংলা ভয়েস সেকশন (প্রাথমিক কাঠামো)

- কান (শোনা): whisper.cpp ছোট মডেল লোকালে — বাংলা বোঝে, খরচ ০,
  4GB RAM পিসিতে চলে।
- মুখ (বলা): Piper TTS লোকালে অথবা Edge TTS অনলাইনে — প্রায় ফ্রি।
- Hermes-এ voice/TTS provider-এর কাঠামো আগেই আছে
  (`agent/tts_provider.py`, `agent/transcription_provider.py`),
  সেখানে বাংলা provider বসানো হবে, মূল কোড বদল না করে।
