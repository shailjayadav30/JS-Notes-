/**
 * PROTOTYPE
 * ----------
 */

function FilmCity(males, females) {
  this.males = males;
  this.females = females;
}

FilmCity.prototype.print = function () {
  return `Males: ${this.males}, Females: ${this.females}`;
};

const city = new FilmCity(40, 20);
city.print();