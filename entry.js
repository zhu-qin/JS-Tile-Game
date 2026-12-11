import { Game } from "./src/game.js"
 
class Entry {
    constructor(game) {
        this.game = new Game();
    }

    render() {
        let canvas = document.getElementById("canvas");
        let ctx = canvas.getContext("2d");
        ctx.strokeText("Outlined Text Here", 50, 140);
    }
}


let entry = new Entry();
entry.render();
// console.log("hello")