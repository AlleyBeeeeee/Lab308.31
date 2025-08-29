let sum = 0;

for (let i = 0; i < 5; i++) {
  if (i % 2 === 0) continue;

  sum += i;
}

console.log(sum);

let i = 0;
while (i < 3) {
  console.log(i);

  i++;
}

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("Fizz Buzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

let number = 100;
while (number >= 0) {
  console.log(number);
  number--;
}

for (let i = 10; i >= 1; i--) {
  console.log(i);
}

for (let i = 1; i <= 10; i += 2) {
  console.log(i);
}

let hash = "";
for (let i = 1; i <= 7; i++) {
  hash += "#";
  console.log(hash);
}

let x = 5;

while (x < 100) {
  console.log(x);
  x += 5;
}

let z = 0;
while (z <= 20) {
  if (z % 2 === 0) {
    console.log(z * 3);
  }
  z++;
}

let a = 4;
let b = 10;

let c = b - a;

let count = 0;

while (c > 0) {
  c = c - 0.25;
  count++;
}

console.log(`Romeo received ${count} quarters.`);
