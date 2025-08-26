// Use map() to return an array of squares from [1, 2, 3, 4, 5].

const numbers = [1, 2, 3, 4, 5];

const square_array = numbers.map(find_square);

function find_square(num) {
  return num * num;
}

console.log(square_array);
