// Given an array of prices, use reduce() to calculate the total.

const prices_array = [10, 5, 10, 80, 75, 40, 250, 120, 70, 30];

const total_price_array = prices_array.reduce(total_function);

let total = "";

function total_function(each_price , total) {
  return total + each_price;
}

console.log(total_price_array);
