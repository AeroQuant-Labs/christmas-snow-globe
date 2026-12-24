# Christmas Snow Globe

Write a short Christmas message, put it in a 3D snow globe and send it to someone you love as a link.

## How it works

1. Press **Write a message** and fill in who it is for, the message (up to 200 characters) and your name.
2. Copy the link or send it on WhatsApp.
3. The person who opens it sees the message on the page and inside the globe.

There is no database. The message is stored in the link itself, after the `#`, so anyone with the link can read it and a sent message can't be changed or deleted.

## Setup

```bash
npm ci
npm start
npm run build
```

## Credits

- Scene based on [3D Merry Christmas](https://threejs-christmas.vercel.app/) by Anderson Mancini, from the luxuereal/3d-merry-xmas repo
- [Snow globe model](https://sketchfab.com/3d-models/snowglobe-day-11-3dinktober2019-snow-08b4443a71c94647a1298346a1ea1203) by MMKH, CC BY 4.0
- Noto Sans font, SIL Open Font License (see `public/NotoSans-LICENSE.txt`)
