# Video calling app

Video calls in the browser. People who enter the same room ID can call each other, and audio and video go directly between their browsers over WebRTC.

| Folder | What it is |
|---|---|
| `backend/` | Signalling server (Socket.IO). It introduces the browsers to each other and never sees the audio or video. |
| `frontend/my-app/` | Web app (Next.js) |

## Run it

You need Node.js 20 or later.

1. Start the signalling server:

   ```sh
   cd backend
   npm ci
   npm start
   ```

2. In a second terminal, start the web app:

   ```sh
   cd frontend/my-app
   npm ci
   npm run dev
   ```

3. Open <http://localhost:3000/chat> in two browser windows, enter the same room ID in both and allow the camera. The call starts when the second person joins; press **Accept** there to answer.

### If port 5000 is taken

On a Mac, AirPlay Receiver uses port 5000, so the server stops with `EADDRINUSE`. Pick another port for both parts:

```sh
PORT=5001 npm start                                          # in backend/
NEXT_PUBLIC_SERVER_URL=http://localhost:5001 npm run dev     # in frontend/my-app/
```

## Good to know

- Browsers only allow the camera on `localhost` or over HTTPS, so calling from another device needs HTTPS.
- Only a public STUN server is set up. Calls between strict networks, such as some offices and mobile carriers, also need a TURN server.
- Rooms have no password. Anyone who knows the room ID can join.
