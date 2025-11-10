import goblinImage from "../../img/goblin.png";

export class GameBoard {
  constructor(element) {
    this._element = element;
    this.image = document.createElement("img");
    this.image.src = goblinImage;
    this.image.className = "game-image";
    this.onCellClick = null;

    this.endContainer = document.createElement("div");
    this.endTitle = document.createElement("h1");
    this.startBtn = document.createElement("button");
    this.startBtnText = document.createElement("h2");

    this._boardClickHandler = this.handleBoardClick.bind(this);
  }

  createBoard() {
    this.hideStarBoard();
    for (let elementId = 0; elementId < 16; elementId++) {
      const square = document.createElement("div");
      square.className = "square";
      square.dataset.id = elementId;
      this._element.append(square);
    }

    this._element.removeEventListener("click", this._boardClickHandler);
    this._element.addEventListener("click", this._boardClickHandler);
  }

  handleBoardClick(event) {
    const square = event.target.closest(".square");

    if (!square) return;

    const clickedId = parseInt(square.dataset.id);

    if (this.onCellClick) {
      this.onCellClick(clickedId);
    }
  }

  showGoblin(position) {
    if (position === null || position === undefined) {
      return;
    }

    this.hideGoblin();
    const square = this._element.querySelector(`[data-id="${position}"]`);

    if (!square) {
      return;
    }

    square.append(this.image);
    square.classList.add("square-active");
  }

  hideGoblin() {
    const activeSquare = this._element.querySelector(".square-active");
    if (activeSquare) {
      activeSquare.classList.remove("square-active");
      this.image.remove();
    }
  }

  deleteBoard() {
    for (let element of this._element.querySelectorAll(".square")) {
      element.remove();
    }
  }

  showEndBoard(status) {
    this._element.classList.add("end-board");

    if (status === "win") {
      this.endTitle.textContent = "Вы победили!";
    } else {
      this.endTitle.textContent = "Вы проиграли!";
    }

    this.endContainer.className = "end-board-items";
    this.endTitle.className = "end-title";
    this.startBtn.className = "start-game-btn";
    this.startBtnText.textContent = "Ещё раз!";

    this.startBtn.append(this.startBtnText);
    this.endContainer.append(this.endTitle);
    this._element.append(this.endContainer);
    this._element.append(this.startBtn);
  }

  hideEndBoard() {
    this._element.classList.remove("end-board");
    this.endContainer.remove();
    this.startBtn.remove();
  }

  showStartBoard() {
    this._element.classList.add("start-board");
    this.startBtnText.textContent = "Начать игру";
    this.startBtn.append(this.startBtnText);
    this.startBtn.className = "start-game-btn";
    this._element.append(this.startBtn);
  }

  hideStarBoard() {
    this._element.classList.remove("start-board");
    this.endContainer.remove();
    this.startBtn.remove();
  }

  clear() {
    this._element.removeEventListener("click", this._boardClickHandler);
    this.deleteBoard();
    this.hideEndBoard();
    this.hideStarBoard();
    this.hideGoblin();
  }
}
