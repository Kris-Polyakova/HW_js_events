import goblinImage from "../../img/goblin.png";

export class GameBoard {
  constructor(element) {
    this._element = element;
    this.image = document.createElement("img");
    this.image.src = goblinImage;
    this.image.className = "game-image";
  }

  createBoard() {
    for (let elementId = 0; elementId < 16; elementId++) {
      const square = document.createElement("div");
      square.id = elementId;
      square.className = "square";
      this._element.append(square);
    }
    this.activate(this.getNewId(8));
  }

  getNewId(squareId) {
    let newId = Math.floor(Math.random() * 16);
    if (newId != squareId) {
      return newId;
    } else {
      return this.getNewId(newId);
    }
  }

  activate(squareId) {
    this._element.children[squareId].append(this.image);
    this._element.children[squareId].classList.add("square-active");
  }

  deactivate() {
    document.querySelector(".game-image").remove();
    document.querySelector(".square-active").classList.remove("square-active");
  }

  updateBoard() {
    const activeId = document.querySelector(".square-active").id;
    this.deactivate();
    this.activate(this.getNewId(activeId));
  }
}
