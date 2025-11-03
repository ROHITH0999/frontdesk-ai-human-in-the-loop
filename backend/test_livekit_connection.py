import asyncio
from livekit import api

async def main():
    url = "wss://frontend-ai-b1o5q8ro.livekit.cloud"
    key = "APIEYjBotegRPSY"
    secret = "01d1e99peXnRtRHGO0tVLEtr8DR0lfoH51aarxi73zzA"

    async with api.LiveKitAPI(url, key, secret) as client:
        try:
            # Older SDK uses RoomService.list_rooms(request)
            req = api.ListRoomsRequest()
            res = await client.room.list_rooms(req)
            print("✅ Connection successful!")
            print(f"Rooms found: {len(res.rooms)}")
        except Exception as e:
            print("❌ Connection failed:", e)

if __name__ == "__main__":
    asyncio.run(main())
