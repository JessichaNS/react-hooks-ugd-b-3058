"use client";
import { useState, useEffect, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Game1() {
  const holes = Array.from({ length: 9 });

  const [moleIndex, setMoleIndex] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [time, setTime] = useState<number>(30);
  const [gameActive, setGameActive] = useState<boolean>(false);
  const [highScore, setHighScore] = useState<number>(0);

  // Load High Score
  useEffect(() => {
    const savedHighScore = localStorage.getItem("whack_highscore");
    if (savedHighScore) {
      setHighScore(Number(savedHighScore));
    }
  }, []);

  /**
   * LOGIKA MOLE (TIKUS)
   * Menggunakan setTimeout rekursif agar lebih stabil di iPad.
   * Interval 800ms memberikan waktu yang cukup untuk layar sentuh merespon.
   */
  useEffect(() => {
    if (!gameActive) {
      setMoleIndex(null);
      return;
    }

    let timerId: NodeJS.Timeout;

    const spawnMole = () => {
      const randomIndex = Math.floor(Math.random() * holes.length);
      setMoleIndex(randomIndex);

      // Gunakan durasi sedikit lebih lama (800ms) agar di iPad tidak "loncat-loncat"
      timerId = setTimeout(spawnMole, 800);
    };

    spawnMole();

    return () => clearTimeout(timerId);
  }, [gameActive]);

  // LOGIKA TIMER
  useEffect(() => {
    if (!gameActive) return;

    const countdown = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [gameActive]);

  useEffect(() => {
    if (time === 0 && !gameActive && score > 0) {
      toast.info("🚩 Waktu habis!", { autoClose: 1500 });

      if (score > highScore) {
        localStorage.setItem("whack_highscore", score.toString());
        setHighScore(score);
        toast.success("🚩 New High Score!", { autoClose: 1500 });
      }
    }
  }, [time, gameActive, score, highScore]);

  const hitMole = (index: number) => {
    if (index === moleIndex && gameActive) {
      setScore((prev) => prev + 1);
      setMoleIndex(null); 
    }
  };

  const startGame = () => {
    setScore(0);
    setTime(30);
    setGameActive(true);
    toast.info("⏱ Mulai!", { autoClose: 1000 });
  };

  return (
    <div className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-xl max-w-sm w-full select-none">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">🐭 Tap the Mouse</h1>
        
        <div className="flex justify-center gap-4 mt-2">
          <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">
            Score: {score}
          </div>
          <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-bold">
            Time: {time}s
          </div>
        </div>
        <div className="text-sm text-gray-500 mt-2 font-semibold">⭐ High Score: {highScore}</div>
      </div>

      {!gameActive && (
        <button 
          className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-bold transition-transform active:scale-95"
          onClick={startGame}
        >
          🚀 Start Game
        </button>
      )}

      <div 
        className="grid grid-cols-3 gap-3 bg-amber-800 p-3 rounded-xl shadow-inner"
        style={{ touchAction: 'manipulation' }} 
      >
        {holes.map((_, index) => (
          <div 
            key={index} 
            onClick={() => hitMole(index)} 
            className="w-20 h-20 bg-amber-950 rounded-lg flex items-center justify-center text-4xl cursor-pointer active:bg-amber-900 transition-colors shadow-lg overflow-hidden"
          >
            {moleIndex === index && (
              <div className="animate-bounce select-none">🐹</div>
            )}
          </div>
        ))}
      </div>

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
}