/**
 * CALL / APPLY
 * --------------
 */

function cookDish(dish) {
  return `${this.name} cooks ${dish}`;
}

const person = { name: "Sharma ji" };

cookDish.call(person, "Paneer");
cookDish.apply(person, ["Paneer"]);