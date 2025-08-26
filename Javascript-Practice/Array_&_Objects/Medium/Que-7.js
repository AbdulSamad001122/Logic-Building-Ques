// Given an object with nested properties, access a deeply nested value (e.g., user.address.city).

const user = {
  name: "Samad",
  address: {
    city: "Karachi",
    zip: 12345,
  },
};

console.log(user.address.city);
