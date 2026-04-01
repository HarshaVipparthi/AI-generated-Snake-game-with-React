import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export const SnakeGame = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood());
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if ate food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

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
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 font-mono">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-[400px] px-4 gap-4">
        <div className="magenta-border bg-magenta/5 p-2">
          <div className="text-cyan text-sm glitch-tear" data-text={`SCORE: ${score}`}>
            SCORE: {score}
          </div>
        </div>
        <div className="text-magenta text-[10px] tracking-widest uppercase animate-pulse">
          {gameOver ? '!! CRITICAL_ERROR !!' : isPaused ? '|| STANDBY ||' : '>> EXECUTING <<'}
        </div>
      </div>

      <div 
        className="relative bg-bg cyan-border overflow-hidden"
        style={{ 
          width: '400px', 
          height: '400px',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ x: 0, y: 0 }}
            className={`${i === 0 ? 'bg-cyan' : 'bg-cyan/40'}`}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            backgroundColor: ['#ff00ff', '#00ffff', '#ff00ff'],
            scale: [1, 1.2, 1]
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="bg-magenta"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-bg/90 flex flex-col items-center justify-center z-10 backdrop-blur-sm p-8 text-center"
            >
              {gameOver ? (
                <>
                  <h2 className="text-xl text-magenta glitch-tear mb-6" data-text="VOID_COLLISION">VOID_COLLISION</h2>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-2 magenta-border text-magenta hover:bg-magenta hover:text-bg transition-colors uppercase text-xs"
                  >
                    REBOOT_SYSTEM
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-xl text-cyan glitch-tear mb-6" data-text="PROCESS_HALTED">PROCESS_HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2 cyan-border text-cyan hover:bg-cyan hover:text-bg transition-colors uppercase text-xs"
                  >
                    RESUME_LINK
                  </button>
                  <p className="mt-6 text-[8px] text-cyan/40 uppercase tracking-widest">
                    PRESS_SPACE_TO_TOGGLE
                  </p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[8px] text-cyan/40 uppercase tracking-[0.3em]">
        CMD: ARROW_KEYS = VECTOR_SHIFT // SPACE = HALT
      </div>
    </div>
  );
};
