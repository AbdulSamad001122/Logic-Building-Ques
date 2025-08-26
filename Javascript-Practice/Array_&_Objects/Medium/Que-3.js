// Use filter() to return only even numbers from an array.

const numbers_array = [22, 35, 66, 89, 70, 12, 33, 66, 44, 92, 18, 100, 101];

const just_even_numbers_array = numbers_array.filter(find_even_numbers);

function find_even_numbers(each_number) {
  return each_number % 2 == 0;
}

console.log(just_even_numbers_array);
