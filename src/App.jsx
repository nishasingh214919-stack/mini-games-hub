
import { useState } from "react";

import TicTacToe from "./games/TicTacToe";
import RockPaperScissors from "./games/RockPaperScissors";

function App() {
  const [selectedGame, setSelectedGame] = useState("tic-tac-toe");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center px-4 py-12">

      <div className="w-full max-w-lg">

        {/* Heading */}
        <div className="text-center mb-8">
       

          <h1 className="text-3xl font-bold text-slate-800">
            Mini Games
          </h1>

          <p className="text-slate-500 mt-2">
            Select your favorite game and start playing.
          </p>
        </div>

        {/* Game Selector */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">

          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Choose Game
          </label>

          <select
            value={selectedGame}
            onChange={(e) => setSelectedGame(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="tic-tac-toe">Tic Tac Toe</option>
            <option value="rock-paper-scissors">
              Rock Paper Scissors
            </option>
          </select>

          {/* Selected Game */}
          <div className="mt-6">
            {selectedGame === "tic-tac-toe" ? (
              <TicTacToe />
            ) : (
              <RockPaperScissors />
            )}
          </div>

        </div>

        <p className="text-center text-sm text-slate-400 mt-6">
          Made with React & Tailwind CSS
        </p>

      </div>
    </div>
  );
}

export default App;
