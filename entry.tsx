import { Game } from "./src/game.tsx"
 

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';


// Use a non-null assertion (!) or type assertion (as HTMLElement)
const rootElement = document.getElementById('root')!;

import {useReducer} from 'react';

interface State {
   count: number
};

type CounterAction = 
  | { type: "reset" }
  | { type: "setCount"; value: State["count"] }

const initialState: State = { count: 0 };

function stateReducer(state: State, action: CounterAction): State {
  switch (action.type) {
    case "reset":
      return initialState;
    case "setCount":
      return { ...state, count: action.value };
    default:
      throw new Error("Unknown action");
  }
}

function App() {
  const [state, dispatch] = useReducer(stateReducer, initialState);

  const addFive = () => dispatch({ type: "setCount", value: state.count + 5 });
  const reset = () => dispatch({ type: "reset" });

  return (
    <div>
      <h1>Welcome to my counter</h1>

      <p>Count: {state.count}</p>
      <button onClick={addFive}>Add 5</button>
      <button onClick={reset}>Reset</button>
      <button onClick={() => entry.game.start()}>Start Game</button>
      <button onClick={() => entry.game.stop()}>Stop Game</button>
    </div>
 
  );
}


createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);



class Entry {
    game: Game;
    constructor(game: Game) {
        this.game = new Game(800, 600);
    }
}


let entry = new Entry();

function intersect(rectA, rectB) {
  return (
    rectA.x < rectB.x + rectB.width &&
    rectA.x + rectA.width > rectB.x &&
    rectA.y < rectB.y + rectB.height &&
    rectA.y + rectA.height > rectB.y
  );
}

// Example usage:
const box1 = { x: 10, y: 10, width: 50, height: 50 };
const box2 = { x: 40, y: 40, width: 50, height: 50 };

console.log(intersect(box1, box2))
console.log(intersect(box2, box1))