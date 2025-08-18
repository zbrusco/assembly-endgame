# Assembly Endgame

**Assembly Endgame** is a React-based Hangman-style game where each wrong guess makes a programming language disappear from the world!

<p align="center">
  <img src="https://github.com/user-attachments/assets/b73f3a4d-ff64-4521-bb56-6cde8b5368c4" alt="Assembly Endgame Demo" />
</p>

---

## Highlights

- Dynamically guesses letters and tracks wrong attempts
- Visualizes “lost” languages as colored badges
- Confetti celebration for wins
- Accessible: screen reader announcements for correct/incorrect guesses
- Fully built with **React** and plain CSS

---

## Tech Stack

- **Frontend:** React (Functional Components, Hooks: `useState`, `useEffect`), with `React.memo` for optimized re-renders
- **Styling:** Plain CSS, dynamic badges and keyboard
- **State & Effects:** Tracks guessed letters, remaining attempts, and game state
- **Animations:** Confetti effect on win using `react-confetti`

---

## How It Works

1. A random word is selected from a pool of 450+ words
2. Click letters on the on-screen keyboard to guess the word
3. Correct guesses reveal letters, wrong guesses snap one of the 8 languages out of existence
4. Game ends when the word is guessed or all attempts are used
5. Click **New Game** to reset and start again

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/zbrusco/assembly-endgame.git

# Navigate into the project
cd assembly-endgame

# Install dependencies
npm install

# Start the app
npm run dev
```

<sub>Built during a Scrimba React course; code, styling, and features were implemented independently.</sub>
