import { GameBoard } from "./GameBoard";

export class Game {
  constructor() {
    this.successCount = 0;
    this.requiredSuccessCount = 100;
    this.failCount = 0;
    this.requiredFailCount = 5;
    this.currentPosition = null;
    this.roundTimer = null;
    this.roundDuration = 1000;

    this.board = new GameBoard(document.querySelector(".game-board"));
    this.board.onCellClick = this.handleCellClick.bind(this);

    this.board.startBtn.addEventListener("click", () => {
      this.restart();
    });

    this.successCounter = document.querySelector(".counter-success");
    this.failCounter = document.querySelector(".counter-fail");
  }

  init() {
    this.board.showStartBoard();
  }

  restart() {
    this.stop();
    this.failCount = 0;
    this.successCount = 0;
    this.failCounter.textContent = 0;
    this.successCounter.textContent = 0;
    this.board.clear();
    this.start();
  }

  start() {
    this.board.hideStarBoard();
    this.board.createBoard();
    this.startRound();
  }

  startRound() {
    if (this.roundTimer) {
      clearTimeout(this.roundTimer);
    }

    if (
      this.failCount >= this.requiredFailCount ||
      this.successCount >= this.requiredSuccessCount
    ) {
      return;
    }

    const newPosition = this.getRandomPosition();
    this.board.showGoblin(newPosition);
    this.currentPosition = newPosition;

    this.roundTimer = setTimeout(() => {
      this.handleMiss();
    }, this.roundDuration);
  }

  handleCellClick(clickedPosition) {
    if (this.roundTimer) {
      clearTimeout(this.roundTimer);
      this.roundTimer = null;
    }

    if (clickedPosition === this.currentPosition) {
      this.handleSuccess();
    } else {
      this.handleFail("wrong_click");
    }

    if (this.successCount === this.requiredSuccessCount) {
      this.win();
    } else {
      this.startRound();
    }
  }

  handleMiss() {
    this.handleFail();
  }

  handleSuccess() {
    this.successCount++;
    this.successCounter.textContent = this.successCount;
  }

  handleFail() {
    this.failCount++;
    this.failCounter.textContent = this.failCount;

    if (this.failCount === this.requiredFailCount) {
      this.lose();
    } else {
      this.startRound();
    }
  }

  getRandomPosition() {
    const activeSquare = document.querySelector(".square-active");
    let newId;

    do {
      newId = Math.floor(Math.random() * 16);
    } while (activeSquare && parseInt(activeSquare.dataset.id) === newId);

    return newId;
  }

  stop() {
    clearTimeout(this.roundTimer);
    this.roundTimer = null;
    this.currentPosition = null;
    this.board.deleteBoard();
  }

  win() {
    this.stop();
    this.board.showEndBoard("win");
  }

  lose() {
    this.stop();
    this.board.showEndBoard("fail");
  }
}
