import os
import json
import time
import asyncio
import requests
import difflib
import uuid
from dotenv import load_dotenv
from gtts import gTTS
from playsound import playsound
from vosk import Model, KaldiRecognizer
import pyaudio

load_dotenv()

print("🚀 Frontdesk AI (Offline Voice Mode) starting up...")

# --- File paths ---
MODEL_PATH = "models/vosk-model-small-en-us-0.15"
KNOWLEDGE_PATH = os.path.join(os.path.dirname(__file__), "../../", "shared", "knowledge_base.json")

# --- Load Vosk model ---
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError("❌ Missing Vosk model. Please extract it into /models first.")
vosk_model = Model(MODEL_PATH)


class FrontdeskAgent:
    def __init__(self):
        self.knowledge = {}
        self.last_loaded = 0
        self.load_knowledge()

    def load_knowledge(self):
        """Load or reload the knowledge base"""
        try:
            mtime = os.path.getmtime(KNOWLEDGE_PATH)
            if mtime != self.last_loaded:
                with open(KNOWLEDGE_PATH, "r", encoding="utf-8") as f:
                    self.knowledge = json.load(f)
                self.last_loaded = mtime
                print(f"📚 Loaded {len(self.knowledge)} knowledge entries.")
        except Exception as e:
            print("⚠️ Could not load knowledge base:", e)

    async def listen_and_recognize(self):
        """Continuously listen via mic (offline Vosk STT)"""
        recognizer = KaldiRecognizer(vosk_model, 16000)
        mic = pyaudio.PyAudio()
        stream = mic.open(format=pyaudio.paInt16, channels=1, rate=16000,
                          input=True, frames_per_buffer=8000)
        stream.start_stream()

        print("🎤 Listening (offline)... Speak now!")

        while True:
            self.load_knowledge()
            data = stream.read(4000, exception_on_overflow=False)
            if recognizer.AcceptWaveform(data):
                result = json.loads(recognizer.Result())
                text = result.get("text", "").strip()
                if text:
                    print(f"🧠 Heard: {text}")
                    await self.handle_question(text)

    async def handle_question(self, question):
        """Find answer in JSON or escalate"""
        question = question.lower()
        best_match = difflib.get_close_matches(question, self.knowledge.keys(), n=1, cutoff=0.6)

        if best_match:
            answer = self.knowledge[best_match[0]]
            await self.respond(answer)
        else:
            await self.respond("Let me check with my supervisor and get back to you.")
            print(f"❓ Unknown question: {question}")

            try:
                res = requests.post(
                    "http://127.0.0.1:8000/agent/request_help",
                    params={"caller_id": "001", "question": question},
                )
                if res.status_code == 200:
                    print("📨 Sent help request to supervisor.")
                    await self.wait_for_learning(question)
                else:
                    print("⚠️ Failed to send help request:", res.text)
            except Exception as e:
                print("⚠️ Error contacting supervisor:", e)

    async def wait_for_learning(self, question):
        """Wait for supervisor to add answer"""
        print("🕒 Waiting for supervisor to add new answer...")
        for _ in range(10):
            await asyncio.sleep(3)
            self.load_knowledge()
            best_match = difflib.get_close_matches(question, self.knowledge.keys(), n=1, cutoff=0.8)
            if best_match:
                new_answer = self.knowledge[best_match[0]]
                print(f"🧠 Learned new response: {new_answer}")
                await self.respond(f"Thank you for waiting! {new_answer}")
                return
        print("⚠️ No new response found after waiting.")

    async def respond(self, text):
        """Play a spoken response using gTTS"""
        print(f"🗣️ Agent says: {text}")
        try:
            filename = f"response_{uuid.uuid4().hex}.mp3"
            tts = gTTS(text)
            tts.save(filename)
            playsound(filename)
            time.sleep(0.3)
            os.remove(filename)
        except Exception as e:
            print("⚠️ Error in TTS:", e)


async def main():
    print("✅ Frontdesk AI offline assistant ready.")
    agent = FrontdeskAgent()
    await agent.respond("Hello! This is Frontdesk AI offline version. How can I help you today?")
    await agent.listen_and_recognize()


if __name__ == "__main__":
    asyncio.run(main())
