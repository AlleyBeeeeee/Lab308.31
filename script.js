// for (let i = 1; i <= 100; i++) {
//   if (x % 3 == 0 && x % 5) {
//     //   if (i % 15 === 0) {
//     console.log("Fizz Buzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }

// Part Two : Prime Time

// let n = 4

let n = 4;

for (let num_to_check = n + 1; ; num_to_check++) {
  let is_prime = true;

  if (num_to_check <= 1) {
    is_prime = false;
  } else {
    for (let i = 2; i <= Math.sqrt(num_to_check); i++) {
      if (num_to_check % i === 0) {
        is_prime = false;
        break;
      }
    }
  }
  if (is_prime) {
    console.log(`The next prime number after ${n} is ${num_to_check}.`);

    break;
  }
}
