// Use Object.entries() to loop through and print key-value pairs of an object.

let object = {
  name: "Abdul Samad",
  age: 16,
  class: "1s year",
  city: "Karchi",
};

for (let key in object) {
  console.log(key + ":" + object[key]);
}
