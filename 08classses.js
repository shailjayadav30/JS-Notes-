/**
 * CLASSES
 * --------
 */

class Player {
  constructor(name, category) {
    this.name = name;
    this.category = category;
  }

  play() {
    return `${this.name} is a ${this.category}`;
  }
}

const player1 = new Player("shubham", "batsman");