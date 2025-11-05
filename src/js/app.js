// TODO: write code here

import { GameBoard } from "./game/GameBoard";

const gameBoard = new GameBoard(document.querySelector(".game-board"));

gameBoard.createBoard();

setInterval(() => {
  gameBoard.updateBoard();
}, 1000);
