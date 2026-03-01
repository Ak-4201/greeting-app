# Greeting App

A modern greeting web app with a **retro theme**, label, text input, Greet button, dynamic "Hello &lt;name&gt;" message, and **three random background animations** (confetti, party popper, glowing burst) that run one at a time with no overlap.

## Commands to Run and See Output

### 1. Install dependencies (first time only)

```bash
npm install
```

### 2. Run the app in development

```bash
npm run dev
```

Then open **http://localhost:5173** in your browser. You should see:

- **Enter Your Name** label
- A text input with placeholder **Type your name here**
- A **Greet** button
- After clicking Greet: **Hello** (or **Hello &lt;name&gt;** if you typed a name) below the button, and one random animation (confetti, party popper, or glowing burst) in the background. Each click clears the previous animation and plays a new random one.

### 3. Build for production

```bash
npm run build
```

Output is in the `dist/` folder.

### 4. Preview the production build locally

```bash
npm run preview
```

Open the URL shown (e.g. **http://localhost:4173**) to view the built app.

### 5. Run tests

```bash
npm run test
```

Expected: **9 tests pass**, covering:

- Label "Enter Your Name" is displayed  
- Text input with placeholder "Type your name here"  
- Button labeled "Greet"  
- Click shows "Hello " + entered name below the button  
- Empty input shows "Hello"  
- Name is trimmed (whitespace removed)  
- One animation runs when Greet is clicked  
- Only one animation at a time (no overlap)  
- Greeting updates when name changes and Greet is clicked again  

---

## Project structure

```
GreetingApp/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── App.test.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── animations/
    │   ├── ConfettiAnimation.tsx
    │   ├── PartyPopperAnimation.tsx
    │   └── GlowingBurstAnimation.tsx
    └── test/
        └── setup.ts
```

## Features

- **UI:** Centered card with retro styling (dark background, orange/teal accents, scanline effect).
- **Greeting:** "Hello " + name below the button; empty name shows "Hello"; name is trimmed.
- **Animations:** On each Greet click, the current animation is cleared, then one of three runs at random: **confetti**, **party popper**, or **glowing burst**. No overlapping animations.
