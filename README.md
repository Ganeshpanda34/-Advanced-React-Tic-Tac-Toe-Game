# Advanced React Tic-Tac-Toe Game

A modern, feature-rich Tic-Tac-Toe game built with **React** and styled with **Tailwind CSS**. This project goes beyond a simple game, featuring a sleek cyberpunk UI, engaging animations, sound effects, and a smart AI opponent.

 
![Project Screenshot](./src/assets/GaneshGame.png)

---

## ✨ Features

This project includes a wide range of modern web development features:

- **Responsive Design**: A fluid layout that looks great on all devices, from mobile phones to desktop screens.
- **Two Game Modes**:
  - **Player vs. Player**: Play against a friend on the same device.
  - **Player vs. AI**: Challenge a computer-controlled opponent.
- **Smart AI Opponent**: The AI isn't just random. It will:
  - **Win**: Actively look for a winning move.
  - **Block**: Prevent the player from winning on their next turn.
- **Comprehensive Scoreboard**: Tracks the scores for 'X', 'O', and the number of draws.
- **Engaging Animations**:
  - **Pop-in Animation**: 'X' and 'O' marks animate into place.
  - **Board Flip**: The entire board flips over when the game is reset.
  - **Gradient Borders**: Squares feature a pulsing gradient border for a dynamic look.
  - **Winning Line Highlight**: The winning combination of squares is clearly highlighted.
- **Sound Effects**: Audio feedback for moves, wins, draws, and resets to enhance the user experience.
- **Game Controls**:
  - **Reset Game**: A button to restart the current round at any time.
  - **Mode Switching**: Seamlessly switch between game modes, which also resets the score.
- **Auto-Reset**: The game automatically resets 5 seconds after a win or draw is declared.
- **Modern UI/UX**: A "glassmorphism" container and cyberpunk theme create a visually appealing interface.

---

## 🛠️ Technologies Used

- **[React.js](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[Vite](https://vitejs.dev/)**: A next-generation frontend tooling for a faster and leaner development experience.
- **[PostCSS](https://postcss.org/)**: Used for nesting support within Tailwind CSS.

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (or [Yarn](https://yarnpkg.com/)) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

---

## 📂 Project Structure

The main application logic is organized within the `src` directory:

```
src/
├── assets/
│   ├── GameOver.mp3
│   ├── Tap.mp3
│   └── won.mp3
├── components/
│   ├── Board.jsx       # Renders the 3x3 game board and squares
│   ├── Modal.jsx       # Displays the winner/draw message
│   ├── ScoreBoard.jsx  # Displays the scores for X, O, and Draws
│   └── Square.jsx      # Represents a single clickable square
├── App.jsx             # Main application component with all game logic
└── main.jsx            # Entry point of the React application
```

---

## 💡 How It Works

The core logic resides in `App.jsx`, which manages the game's state using React Hooks (`useState`, `useEffect`).

- **Game State**: The `squares` array holds the state of the 9-square board. Other states like `xIsNext`, `scores`, `gameMode`, and `winner` control the game flow.
- **AI Logic**: The `findBestMove` function in `App.jsx` contains the AI's strategy. It checks for a winning move, then checks to block a player's winning move, and finally falls back to a random move.
- **Components**: The UI is broken down into reusable components. `Board` maps over the `squares` state to render `Square` components, and `ScoreBoard` displays the `scores` state.

---

## 🔮 Future Improvements

- **Unbeatable AI**: Implement the Minimax algorithm for a truly challenging AI opponent.
- **Themes**: Add a theme switcher (e.g., Light/Dark mode).
- **Online Multiplayer**: Use WebSockets (like Socket.IO) to allow two players to compete over the internet.
- **Customization**: Allow players to choose their own marks (instead of just X and O).