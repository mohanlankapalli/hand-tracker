# 🖐️ Hand Tracker

A beginner-friendly real-time hand tracking project built with **MediaPipe Hands** and **vanilla JavaScript**. No frameworks, no complex setup — just open in Chrome and go!

---

## 🚀 Version 1.0 — Current

> This is the starting point. Simple, clean, and easy to understand for beginners.

### What it does
- Detects up to **2 hands** in real time using your webcam
- Draws **21 landmark dots** on each hand
- Highlights **fingertips** with a glowing pink dot
- Connects all joints with **cyan lines**
- Shows a live **hand count** on screen

### Built with
- **HTML, CSS, JavaScript** — no frameworks
- **MediaPipe Hands** by Google — the AI that detects hand points
- **No install needed** — runs directly in Chrome

---

## 📁 Project Structure

```
hand-tracker-project/
│
├── index.html        ← Open this in Chrome to run the app
│
├── css/
│   └── style.css     ← All colours, fonts, and layout
│
└── js/
    ├── config.js     ← All settings (colours, sizes, model options)
    ├── draw.js       ← Drawing functions (dots, lines, labels)
    └── main.js       ← Camera setup and MediaPipe initialization
```

---

## ▶️ How to Run

1. Download or clone this repository
2. Open `index.html` in **Google Chrome**
3. Click **Allow** when the browser asks for camera permission
4. Show your hand to the camera — done! 🖐️

> **Note:** Must be opened in Chrome. Other browsers may have issues with the webcam API.

---

## ⚙️ Customize It

All the easy settings are in `js/config.js` — no need to touch the complicated files:

```js
// Change how many hands to track
maxNumHands: 2,

// Change dot colours
jointDot: '#00ffe7',   // normal joints
tipDot:   '#ff6eb4',   // fingertips

// Change dot sizes
tipRadius:   7,
jointRadius: 4,
```

---

## 🧠 How the AI Works

This project uses **MediaPipe Hands** — a pre-trained machine learning model made by Google.

- Google trained it on **millions of hand images**
- It detects **21 landmark points** on each hand in real time
- Your code takes those 21 points and **draws the skeleton** on screen

You don't need to train anything — the AI is ready to use!

---

## 🗺️ Roadmap — Coming in Future Versions

These features are planned for upcoming versions:

- [ ] **v2 — Finger Counter** — count how many fingers are held up
- [ ] **v3 — Gesture Detection** — detect thumbs up, peace sign, fist, etc.
- [ ] **v4 — Effects** — add cool visual effects on fingertips (e.g. Rasengan 🌀)
- [ ] **v5 — Hand Controls** — control things on screen with hand gestures
- [ ] **v6 — Two Hand Gestures** — detect gestures using both hands together

---

## 👶 Beginner Notes

This project was built to be as simple as possible for people learning to code:

- Every file has comments explaining what each line does
- Settings are separated into `config.js` so you don't have to dig into complex code
- No npm, no build tools, no terminal — just open and run

If you're stuck, each file has a clear job:

| File | Job |
|------|-----|
| `index.html` | The frame that holds everything |
| `style.css` | Makes it look good |
| `config.js` | All the settings you want to change |
| `draw.js` | Draws the dots and lines on screen |
| `main.js` | Starts the camera and runs the AI |

---

## 📜 License

Free to use, modify, and learn from. Go build something cool! 🚀
