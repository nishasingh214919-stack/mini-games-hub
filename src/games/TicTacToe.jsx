
import { useState } from "react";
import { RotateCcw, Trophy } from "lucide-react";

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [draws, setDraws] = useState(0);

  const checkWinner = (newBoard) => {
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;

      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[b] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }

    return null;
  };

  const handleCellClick = (index) => {
    if (board[index] || winner || board.every(Boolean)) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;

    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);

    if (gameWinner) {
      setWinner(gameWinner);
      setScores((prev) => ({
        ...prev,
        [gameWinner]: prev[gameWinner] + 1,
      }));
    } else if (newBoard.every(Boolean)) {
      setDraws((prev) => prev + 1);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
  };

  const resetScores = () => {
    restartGame();
    setScores({ X: 0, O: 0 });
    setDraws(0);
  };

  const isDraw = !winner && board.every(Boolean);

  return (
    <div className="w-full">

      {/* Game Heading */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Tic Tac Toe
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Let's see who wins!
        </p>
      </div>

      {/* Scoreboard */}
      <div className="grid grid-cols-3 gap-2 mb-6">

        <div className="bg-purple-50 rounded-xl p-3 text-center">
          <p className="text-sm font-medium text-purple-600">Player X</p>
          <p className="text-2xl font-bold text-purple-700">{scores.X}</p>
        </div>

        <div className="bg-slate-100 rounded-xl p-3 text-center">
          <p className="text-sm font-medium text-slate-600">Draws</p>
          <p className="text-2xl font-bold text-slate-700">{draws}</p>
        </div>

        <div className="bg-cyan-50 rounded-xl p-3 text-center">
          <p className="text-sm font-medium text-cyan-600">Player O</p>
          <p className="text-2xl font-bold text-cyan-700">{scores.O}</p>
        </div>

      </div>

      {/* Turn / Result */}
      <div className="bg-slate-50 rounded-xl p-4 mb-5 text-center">

        {winner ? (
          <div className="flex items-center justify-center gap-2 text-green-600 font-semibold">
            <Trophy size={20} />
            Player {winner} Wins!
          </div>
        ) : isDraw ? (
          <p className="font-semibold text-orange-600">
            It's a Draw!
          </p>
        ) : (
          <p className="font-semibold text-slate-700">
            Player {currentPlayer}'s Turn
          </p>
        )}

      </div>

      {/* Game Board */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-[340px] mx-auto">

        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleCellClick(index)}
            disabled={!!cell || !!winner || isDraw}
            className={`aspect-square rounded-xl text-4xl sm:text-5xl font-bold flex items-center justify-center transition-all duration-200
              ${
                cell === "X"
                  ? "text-purple-600"
                  : "text-cyan-600"
              }
              ${
                cell
                  ? "bg-slate-100"
                  : "bg-white border-2 border-slate-200 hover:border-purple-400 hover:bg-purple-50"
              }
            `}
          >
            {cell}
          </button>
        ))}

      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">

        <button
          onClick={restartGame}
          className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition"
        >
          <RotateCcw size={18} />
          {winner || isDraw ? "Play Again" : "Restart Game"}
        </button>

        <button
          onClick={resetScores}
          className="flex-1 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 rounded-xl transition"
        >
          Reset Scores
        </button>

      </div>

    </div>
  );
}

export default TicTacToe;
