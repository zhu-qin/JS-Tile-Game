import { Game } from "./src/game.tsx"
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root')!;

function App() {
  return (
    <div>
      
    </div>
  );
}


new Game(800, 800)



createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);



