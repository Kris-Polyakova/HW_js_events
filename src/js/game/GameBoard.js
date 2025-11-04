import goblinImage from "../../img/goblin.png";

export class GameBoard {
  constructor(element) {
    this._element = element;
    this.image = document.createElement("img");
    this.image.src = goblinImage;
    this.image.className = "game-image";
  }

  getNewId(squareId) {
    let newId = Math.floor(Math.random() * 15);
    if (newId != squareId) {
      return newId;
    } else {
      return this.getNewId(newId);
    }
  }

  start() {
    this.activate(this.getNewId(8));
  }

  activate(squareId) {
    this._element.children[squareId].appendChild(this.image);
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
