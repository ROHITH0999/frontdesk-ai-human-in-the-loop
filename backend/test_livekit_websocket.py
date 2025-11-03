import os
import asyncio
import websockets
from dotenv import load_dotenv

load_dotenv()

url = os.getenv("LIVEKIT_URL")
if not url:
    url = "wss://frontent-ai-x4h4r5q2.livekit.cloud"

async def test_connection():
    try:
        print(f"🔗 Trying to connect to {url} ...")
        async with websockets.connect(url) as ws:
            print("✅ Connected successfully to LiveKit WebSocket!")
    except Exception as e:
        print(f"❌ Could not connect: {e}")

asyncio.run(test_connection())
