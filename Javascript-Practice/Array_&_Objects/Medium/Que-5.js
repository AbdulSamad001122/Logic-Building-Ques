// Write a function that takes an object and prints only keys whose values are numbers.

let object = {
  name: "Abdul Samad",
  age: 16,
  class: "1s year",
  city: "Karchi",
  birthYear: 2009,
  luckyNumber: 3,
};

let number_keys = [];

function find_number_from_obj(object) {
  for (let key in object) {
    if (typeof object[key] === "number") {
      console.log("Number found!");
      number_keys.push(object[key]);
    }
  }
  return number_keys;
}

console.log(find_number_from_obj(object));
