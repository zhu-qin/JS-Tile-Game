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
        this.game = new Game();
    }

    render(string: String) {
        let canvas = document.getElementById("canvas");
        let ctx = canvas.getContext("2d");
        ctx.strokeText(string, 50, 140);
    }

    sayHello(): String {
        return "Hello World"
    }
}


let entry = new Entry();
entry.render("Hello world One");
console.log(entry.sayHello());
// console.log("hello")