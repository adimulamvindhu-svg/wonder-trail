# Wonder Trail 🌈🦉

A cheerful, child-friendly 50-level general knowledge learning prototype for children under 10, built with React and Vite.

## Highlights

- **Warm, kid-safe design**: Bright storybook illustrations, chunky tactile buttons, large touch targets, readable text, and strong contrast.
- **No account required**: Zero personal information collected. Progress, stars, badges, and streaks stay privately in browser `localStorage`.
- **No ads, no stranger chat, no public profiles, no leaderboards, no punishments, no external links**.
- **Short "How to play" intro**: Explains questions, shiny rewards, levels, and our forgiving daily streak promise.
- **4 Learning Topics & 50-Level Journey**:
  - **Animals** (Levels 1–15): Levels 1–6 are richly handcrafted with story cards, picture-tap questions, choice buttons, and tap-to-match mini-games!
  - **Nature** (Levels 16–28)
  - **Space** (Levels 29–40)
  - **Everyday Life** (Levels 41–50)
- **Audio Read-Aloud & Replay**: Built-in browser text-to-speech (`window.speechSynthesis`) plus gentle Web Audio chimes for taps, hints, correct answers, and level completion.
- **Pip the Owl AI Learning Guide (Demo Mode)**: Clearly labeled as a **Demo Guide • Prepared Responses**. Gives clues, simple explanations, and fun facts; detects and declines personal information; redirects sensitive topics; and says simply when it doesn't know to ask a parent or teacher.
- **Forgiving Daily Streak**: Missing a day never erases progress, stars, or badges — returning kids get a cheerful welcome-back message!
- **Parent Progress View**: Behind a simple grown-up check (`7 + 4 = 11`), showing completed levels, topics explored, curiosity highlights, recent activity, badges, and toggles for the AI guide, voice, auto-read, sound effects, and Preview Unlock All mode.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Expanding the 50-Level Journey

Open `src/data/levels.js`:
- Add a handcrafted level object to `HANDCRAFTED_LEVELS` with any `id` from `1` to `50` and it automatically replaces the generated starter level.
- Supported activity types: `'learn'`, `'picture'`, `'choice'`, and `'match'`.

## Connecting a Live AI Guide Safely

Wonder Trail ships with **zero API keys** in frontend code and runs Pip cleanly in offline Demo Mode (`src/utils/aiGuide.js`).
If you later add a live AI service, see `server/guide-proxy.example.js` for how to keep credentials strictly on a secure server via `process.env.AI_API_KEY`.
