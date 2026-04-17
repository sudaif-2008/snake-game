/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      const isOnSnake = currentSnake.some(p => p.x === newFood.x && p.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#1a1a24'; // Grid line color from theme
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    ctx.shadowBlur = 15;
    prevSnakeRef.current = snake;
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = '#00f3ff'; // Neon Cyan
      ctx.shadowColor = '#00f3ff';
      
      const x = segment.x * cellSize + 1;
      const y = segment.y * cellSize + 1;
      const w = cellSize - 2;
      const h = cellSize - 2;

      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.fill();
    });

    // Draw food
    ctx.fillStyle = '#ff00ff'; // Neon Magenta
    ctx.shadowColor = '#ff00ff';
    ctx.shadowBlur = 20;
    const foodX = food.x * cellSize + cellSize / 2;
    const foodY = food.y * cellSize + cellSize / 2;
    ctx.beginPath();
    ctx.arc(foodX, foodY, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
  }, [snake, food]);

  const prevSnakeRef = useRef<Point[]>(snake);

  return (
    <div className="flex flex-col items-center gap-8 p-4">
      <div className="flex justify-between w-full max-w-[500px] font-mono text-[#00f3ff]">
        <div className="flex flex-col gap-1">
          <div className="text-[10px] uppercase tracking-widest text-[#888891]">High Score</div>
          <div className="text-2xl font-bold">{highScore.toLocaleString()}</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="text-[10px] uppercase tracking-widest text-[#888891]">Score</div>
          <div className="text-4xl font-bold neon-cyan-text">{score.toLocaleString()}</div>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="relative bg-[#050507] border-2 border-[#ff00ff] shadow-[0_0_40px_rgba(255,0,255,0.1)] cursor-none"
          id="snake-canvas"
        />

        <AnimatePresence>
          {(isPaused || gameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center p-8">
                {gameOver ? (
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="mb-6 p-8 border border-[#ff00ff] bg-black shadow-[0_0_30px_rgba(255,0,255,0.2)]"
                  >
                    <h2 className="text-3xl font-bold text-[#ff00ff] mb-2 font-display uppercase tracking-[4px]">Game Over</h2>
                    <p className="text-[#00f3ff] font-mono mb-6 uppercase tracking-widest">Score: {score}</p>
                    <button
                      onClick={resetGame}
                      className="flex items-center gap-2 mx-auto border border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black px-8 py-3 font-bold transition-all uppercase tracking-[2px]"
                    >
                      <RotateCcw size={18} />
                      Restart
                    </button>
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setIsPaused(false)}
                    className="flex flex-col items-center gap-4 group"
                  >
                    <div className="w-20 h-20 flex items-center justify-center bg-[#00f3ff] text-black shadow-[0_0_30px_rgba(0,243,255,0.4)] group-hover:scale-110 transition-transform">
                       <Play size={40} fill="currentColor" />
                    </div>
                    <span className="text-[12px] font-bold tracking-[4px] uppercase text-[#00f3ff] opacity-80 group-hover:opacity-100 transition-opacity">Initialize Arcade</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-white/40 text-xs font-mono uppercase tracking-[0.2em] animate-pulse">
        Use Arrows to Navigate
      </div>
    </div>
  );
};
