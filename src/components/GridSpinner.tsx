import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Pattern = 'rotate' | 'pulse' | 'random' | 'snake' | 'random_snake' | 'wave' | 'cross' | 'spiral' | 'zigzag' | 'diamond' | 'checkerboard' | 'columns' | 'glitch' | 'rain' | 'spark' | 'organic' | 'strobe';

interface GridSpinnerProps {
  size?: number;
  color?: string;
  speed?: number;
  pattern?: Pattern;
  gridSize?: number;
  glowEnabled?: boolean;
}

const GridSpinner: React.FC<GridSpinnerProps> = ({
  size = 48,
  color = '#ffffff',
  speed = 0.5,
  pattern = 'rotate',
  gridSize = 3,
  glowEnabled = true
}) => {
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [tick, setTick] = useState(0);
  const randomSnakeBody = useRef<number[]>([0, 1, 2]);
  
  const totalSquares = gridSize * gridSize;

  useEffect(() => {
    randomSnakeBody.current = [0, 1, 2];
    setActiveIndices([]);
  }, [gridSize, pattern]);

  useEffect(() => {
    const multiplier = (pattern === 'glitch' || pattern === 'strobe') ? 0.2 : 1;
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, speed * 1000 * multiplier);
    return () => clearInterval(interval);
  }, [speed, pattern]);

  useEffect(() => {
    const allIndices = Array.from({ length: totalSquares }, (_, i) => i);

    switch (pattern) {
      case 'rotate': {
        const sequence = [];
        for (let i = 0; i < gridSize; i++) sequence.push(i);
        for (let i = 1; i < gridSize - 1; i++) sequence.push(i * gridSize + gridSize - 1);
        for (let i = gridSize - 1; i >= 0; i--) sequence.push((gridSize - 1) * gridSize + i);
        for (let i = gridSize - 2; i > 0; i--) sequence.push(i * gridSize);
        setActiveIndices([sequence[tick % sequence.length]]);
        break;
      }
      case 'pulse': {
        setActiveIndices(tick % 2 === 0 ? allIndices : []);
        break;
      }
      case 'random': {
        const count = Math.floor(Math.random() * (totalSquares / 2)) + 1;
        const indices = [...allIndices].sort(() => Math.random() - 0.5).slice(0, count);
        setActiveIndices(indices);
        break;
      }
      case 'snake': {
        const sequence = [];
        for (let i = 0; i < gridSize; i++) sequence.push(i);
        for (let i = 1; i < gridSize - 1; i++) sequence.push(i * gridSize + gridSize - 1);
        for (let i = gridSize - 1; i >= 0; i--) sequence.push((gridSize - 1) * gridSize + i);
        for (let i = gridSize - 2; i > 0; i--) sequence.push(i * gridSize);
        
        const head = tick % sequence.length;
        const tail1 = (head - 1 + sequence.length) % sequence.length;
        const tail2 = (head - 2 + sequence.length) % sequence.length;
        setActiveIndices([sequence[head], sequence[tail1], sequence[tail2]]);
        break;
      }
      case 'random_snake': {
        const body = randomSnakeBody.current;
        if (body.some(idx => idx >= totalSquares)) {
          randomSnakeBody.current = [0, 1, 2];
          return;
        }
        const head = body[0];
        const neck = body[1];
        
        const r = Math.floor(head / gridSize);
        const c = head % gridSize;
        const neighbors = [];
        
        if (r > 0) neighbors.push(head - gridSize);
        if (r < gridSize - 1) neighbors.push(head + gridSize);
        if (c > 0) neighbors.push(head - 1);
        if (c < gridSize - 1) neighbors.push(head + 1);
        
        let validMoves = neighbors.filter(n => n !== neck);
        if (validMoves.length === 0) validMoves = neighbors;
        
        const nextHead = validMoves[Math.floor(Math.random() * validMoves.length)];
        randomSnakeBody.current = [nextHead, body[0], body[1]];
        setActiveIndices(randomSnakeBody.current);
        break;
      }
      case 'wave': {
        const rows = Array.from({ length: gridSize }, (_, r) => 
          Array.from({ length: gridSize }, (_, c) => r * gridSize + c)
        );
        setActiveIndices(rows[tick % gridSize]);
        break;
      }
      case 'cross': {
        const mid = Math.floor(gridSize / 2);
        const cross = [];
        for (let i = 0; i < gridSize; i++) {
          cross.push(mid * gridSize + i);
          if (i !== mid) cross.push(i * gridSize + mid);
        }
        const corners = [0, gridSize - 1, (gridSize - 1) * gridSize, totalSquares - 1];
        setActiveIndices(tick % 2 === 0 ? cross : corners);
        break;
      }
      case 'spiral': {
        const sequence = [];
        let top = 0, bottom = gridSize - 1, left = 0, right = gridSize - 1;
        while (top <= bottom && left <= right) {
          for (let i = left; i <= right; i++) sequence.push(top * gridSize + i);
          top++;
          for (let i = top; i <= bottom; i++) sequence.push(i * gridSize + right);
          right--;
          if (top <= bottom) {
            for (let i = right; i >= left; i--) sequence.push(bottom * gridSize + i);
            bottom--;
          }
          if (left <= right) {
            for (let i = bottom; i >= top; i--) sequence.push(i * gridSize + left);
            left++;
          }
        }
        setActiveIndices([sequence[tick % sequence.length]]);
        break;
      }
      case 'zigzag': {
        const sequence = [];
        for (let r = 0; r < gridSize; r++) {
          if (r % 2 === 0) {
            for (let c = 0; c < gridSize; c++) sequence.push(r * gridSize + c);
          } else {
            for (let c = gridSize - 1; c >= 0; c--) sequence.push(r * gridSize + c);
          }
        }
        setActiveIndices([sequence[tick % sequence.length]]);
        break;
      }
      case 'diamond': {
        const mid = Math.floor(gridSize / 2);
        const diamond = [];
        const center = [mid * gridSize + mid];
        for (let r = 0; r < gridSize; r++) {
          for (let c = 0; c < gridSize; c++) {
            if (Math.abs(r - mid) + Math.abs(c - mid) === mid) {
              diamond.push(r * gridSize + c);
            }
          }
        }
        setActiveIndices(tick % 2 === 0 ? diamond : center);
        break;
      }
      case 'checkerboard': {
        const setA = [];
        const setB = [];
        for (let i = 0; i < totalSquares; i++) {
          const r = Math.floor(i / gridSize);
          const c = i % gridSize;
          if ((r + c) % 2 === 0) setA.push(i);
          else setB.push(i);
        }
        setActiveIndices(tick % 2 === 0 ? setA : setB);
        break;
      }
      case 'columns': {
        const cols = Array.from({ length: gridSize }, (_, c) => 
          Array.from({ length: gridSize }, (_, r) => r * gridSize + c)
        );
        setActiveIndices(cols[tick % gridSize]);
        break;
      }
      case 'glitch': {
        const count = Math.floor(Math.random() * totalSquares);
        const indices = [...allIndices].sort(() => Math.random() - 0.5).slice(0, count);
        setActiveIndices(indices);
        break;
      }
      case 'strobe': {
        setActiveIndices(tick % 2 === 0 ? allIndices : []);
        break;
      }
      case 'spark': {
        setActiveIndices([Math.floor(Math.random() * totalSquares)]);
        break;
      }
      case 'rain': {
        const col = Math.floor(Math.random() * gridSize);
        const row = tick % gridSize;
        setActiveIndices([row * gridSize + col]);
        break;
      }
      case 'organic': {
        const neighbors = (idx: number) => {
          const res = [];
          const r = Math.floor(idx / gridSize);
          const c = idx % gridSize;
          if (r > 0) res.push((r - 1) * gridSize + c);
          if (r < gridSize - 1) res.push((r + 1) * gridSize + c);
          if (c > 0) res.push(r * gridSize + (c - 1));
          if (c < gridSize - 1) res.push(r * gridSize + (c + 1));
          return res;
        };
        
        if (tick % 4 === 0 || activeIndices.length === 0) {
          setActiveIndices([Math.floor(Math.random() * totalSquares)]);
        } else {
          const next = new Set<number>();
          activeIndices.forEach(idx => {
            neighbors(idx).forEach(n => {
              if (Math.random() > 0.4) next.add(n);
            });
          });
          setActiveIndices(Array.from(next));
        }
        break;
      }
    }
  }, [tick, pattern, gridSize, totalSquares]);

  const sqSize = size / gridSize;
  const gapSize = Math.max(1, Math.floor(sqSize * 0.15));
  const mainGlow = sqSize * 0.8;
  const coreGlow = sqSize * 0.2;
  const innerBlur = sqSize * 0.5;

  return (
    <div 
      className="grid"
      style={{ 
        width: size, 
        height: size,
        color: color,
        gap: gapSize,
        gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`
      }}
    >
      {Array.from({ length: totalSquares }).map((_, i) => (
        <motion.div
          key={i}
          initial={false}
          animate={{
            backgroundColor: activeIndices.includes(i) ? color : 'rgba(255,255,255,0.05)',
            opacity: activeIndices.includes(i) ? 1 : 0.2,
            scale: activeIndices.includes(i) ? 1 : 0.85,
          }}
          transition={{ 
            duration: speed * 0.8,
            ease: "easeInOut"
          }}
          className="rounded-[1px] relative"
          style={{
            boxShadow: (glowEnabled && activeIndices.includes(i)) 
              ? `0 0 ${mainGlow}px ${color}, 0 0 ${coreGlow}px ${color}` 
              : 'none'
          }}
        >
          <AnimatePresence>
            {(glowEnabled && activeIndices.includes(i)) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.4, scale: 1.2 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{ 
                  backgroundColor: color,
                  filter: `blur(${innerBlur}px)`
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

export default GridSpinner;
