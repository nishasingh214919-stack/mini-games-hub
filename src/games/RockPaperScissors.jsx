
import { useState } from "react";
import { RotateCcw, Trophy, Hand, Scissors, Circle } from "lucide-react";

const choices = [
  { name: "Rock", icon: Circle, emoji: "✊" },
  { name: "Paper", icon: Hand, emoji: "✋" },
  { name: "Scissors", icon: Scissors, emoji: "✌️" },
];

function RockPaperScissors() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [scores, setScores] = useState({
    user: 0,
    computer: 0,
    draw: 0,
  });

  const playGame = (choice) => {
    const randomChoice =
      choices[Math.floor(Math.random() * choices.length)].name;

    setUserChoice(choice);
    setComputerChoice(randomChoice);

    if (choice === randomChoice) {
      setResult("Draw");
      setScores((prev) => ({
        ...prev,
        draw: prev.draw + 1,
      }));
    } else if (
      (choice === "Rock" && randomChoice === "Scissors") ||
      (choice === "Paper" && randomChoice === "Rock") ||
      (choice === "Scissors" && randomChoice === "Paper")
    ) {
      setResult("You Win!");
      setScores((prev) => ({
        ...prev,
        user: prev.user + 1,
      }));
    } else {
      setResult("Computer Wins!");
      setScores((prev) => ({
        ...prev,
        computer: prev.computer + 1,
      }));
    }
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
  };

  const resetScores = () => {
    resetGame();
    setScores({ user: 0, computer: 0, draw: 0 });
  };

  const getEmoji = (name) =>
    choices.find((choice) => choice.name === name)?.emoji || "❔";

  return (
    <div className="w-full">

      {/* Heading */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Rock Paper Scissors
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Choose your move and beat the computer!
        </p>
      </div>

      {/* Scoreboard */}
      <div className="grid grid-cols-3 gap-2 mb-6">

        <div className="bg-purple-50 rounded-xl p-3 text-center">
          <p className="text-xs sm:text-sm text-purple-600 font-medium">
            You
          </p>
          <p className="text-2xl font-bold text-purple-700">
            {scores.user}
          </p>
        </div>

        <div className="bg-slate-100 rounded-xl p-3 text-center">
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Draw
          </p>
          <p className="text-2xl font-bold text-slate-700">
            {scores.draw}
          </p>
        </div>

        <div className="bg-cyan-50 rounded-xl p-3 text-center">
          <p className="text-xs sm:text-sm text-cyan-600 font-medium">
            Computer
          </p>
          <p className="text-2xl font-bold text-cyan-700">
            {scores.computer}
          </p>
        </div>

      </div>

      {/* Choices */}
      <p className="text-center text-sm font-semibold text-slate-700 mb-4">
        Choose your move
      </p>

      <div className="flex justify-center gap-3 sm:gap-5">

        {choices.map((choice) => (
          <button
            key={choice.name}
            onClick={() => playGame(choice.name)}
            className="flex-1 max-w-[105px] aspect-square rounded-2xl border-2 border-slate-200 bg-white hover:bg-purple-50 hover:border-purple-400 transition flex flex-col items-center justify-center gap-2"
          >
            <span className="text-4xl sm:text-5xl">
              {choice.emoji}
            </span>

            <span className="text-xs sm:text-sm font-semibold text-slate-700">
              {choice.name}
            </span>
          </button>
        ))}

      </div>

      {/* Result */}
      {result && (
        <div className="mt-6 bg-slate-50 rounded-2xl p-5 text-center">

          <div className="flex justify-center items-center gap-5 mb-4">

            <div>
              <p className="text-xs text-slate-500 mb-2">You</p>
              <span className="text-4xl">
                {getEmoji(userChoice)}
              </span>
              <p className="text-sm font-semibold mt-2">
                {userChoice}
              </p>
            </div>

            <span className="font-bold text-slate-400">VS</span>

            <div>
              <p className="text-xs text-slate-500 mb-2">Computer</p>
              <span className="text-4xl">
                {getEmoji(computerChoice)}
              </span>
              <p className="text-sm font-semibold mt-2">
                {computerChoice}
              </p>
            </div>

          </div>

          <div className={`font-bold text-xl ${
            result === "You Win!"
              ? "text-green-600"
              : result === "Draw"
              ? "text-orange-500"
              : "text-red-500"
          }`}>
            {result}
          </div>

        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">

        <button
          onClick={resetGame}
          className="flex-1 flex justify-center items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition"
        >
          <RotateCcw size={18} />
          Play Again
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

export default RockPaperScissors;
