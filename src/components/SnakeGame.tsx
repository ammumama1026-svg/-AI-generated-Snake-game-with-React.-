import { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '@/lib/utils';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 120;

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef(direction);
  
  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
        case 'Escape':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (directionRef.current) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Check collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [direction, food, isGameOver, isPaused, generateFood, highScore]);

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full flex justify-between items-end mb-6 border-b-4 border-magenta pb-4">
        <div>
          <h2 className="font-pixel text-magenta text-lg glitch">
            <span>SERPENT_PROTOCOL_v1</span>
            <span>SERPENT_PROTOCOL_v1</span>
            SERPENT_PROTOCOL_v1
          </h2>
          <div className="text-cyan font-terminal text-xl mt-2">
            STATUS: {isGameOver ? 'FATAL_ERROR' : isPaused ? 'SUSPENDED' : 'RUNNING'}
          </div>
        </div>
        <div className="text-right font-pixel text-lg space-y-3">
          <div className="text-cyan glitch">
            <span>MEM_ALLOC: {score.toString().padStart(4, '0')}</span>
            <span>MEM_ALLOC: {score.toString().padStart(4, '0')}</span>
            MEM_ALLOC: {score.toString().padStart(4, '0')}
          </div>
          <div className="text-magenta glitch">
            <span>MAX_MEM: {highScore.toString().padStart(4, '0')}</span>
            <span>MAX_MEM: {highScore.toString().padStart(4, '0')}</span>
            MAX_MEM: {highScore.toString().padStart(4, '0')}
          </div>
        </div>
      </div>

      <div className="relative bg-void jarring-border p-2 w-full aspect-square max-w-[500px]">
        <div 
          className="w-full h-full grid bg-void"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = !isSnakeHead && snake.some(s => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={cn(
                  "border-[1px] border-cyan/10",
                  isSnakeHead && "bg-cyan shadow-[0_0_12px_#00ffff] z-10",
                  isSnakeBody && "bg-cyan/80",
                  isFood && "bg-magenta shadow-[0_0_15px_#ff00ff] flicker"
                )}
              />
            );
          })}
        </div>

        {isGameOver && (
          <div className="absolute inset-0 bg-void/90 flex flex-col items-center justify-center z-20 tear">
            <div className="text-cyan font-pixel text-3xl md:text-4xl mb-8 text-center leading-loose glitch">
              <span>SYSTEM_FAILURE</span>
              <span>SYSTEM_FAILURE</span>
              SYSTEM_FAILURE
            </div>
            <button 
              onClick={resetGame}
              className="mt-6 border-4 border-magenta text-magenta font-pixel text-sm px-6 py-4 hover:bg-magenta hover:text-void transition-colors uppercase cursor-pointer shadow-[4px_4px_0_#00ffff]"
            >
              Reboot_System
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-void/80 flex items-center justify-center z-20">
            <div className="text-magenta font-pixel text-2xl flicker">
              [ SUSPENDED ]
            </div>
          </div>
        )}
      </div>

      <div className="w-full mt-6 text-magenta font-terminal text-lg flex justify-between">
        <span>[W,A,S,D] OR ARROWS TO OVERRIDE</span>
        <span>[SPACE] TO SUSPEND</span>
      </div>
    </div>
  );
}
