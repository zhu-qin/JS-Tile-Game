import { Game } from "./src/game.tsx"
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { useEffect, useRef } from "react";

const rootElement = document.getElementById('root')!;

function GameScreen() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const game = new Game(800,800,canvasRef.current);
        game.start();

        return () => {
            game.destroy();
        };
    }, []);

    return (
    <canvas
        ref={canvasRef}
        width={800}
        height={800}
        style={{ border: "1px solid black" }}
    />
);
}



createRoot(rootElement).render(
  <StrictMode>
    <GameScreen />
  </StrictMode>
);



