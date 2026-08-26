export function productInfo(name, price) {
  return `Sản phẩm: ${name}, Giá: ${price.toLocaleString()} VNĐ`;
}

export function greet(name) {
  return `Xin chào, ${name}!`;
}

export function sumUpTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

export function square(n) {
  return n * n;
}

export function isEven(n) {
  return n % 2 === 0;
}

export function firstElement(arr) {
  return arr[0];
}

export function sum(...nums) {
  return nums.reduce((total, num) => total + num, 0);
}

export function logUserInfo(user) {
  const { name, age } = user;
  return `Name: ${name}, Age: ${age}`;
}

export function extractNames(people) {
  return people.map((p) => p.name).join(", ");
}

export function stringLength(str) {
  return str.length;
}

export function toUpperCase(str) {
  return str.toUpperCase();
}

export function formatCurrency(amount) {
  return `${amount.toLocaleString("en-US")} VNĐ`;
}

export function max(arr) {
  return Math.max(...arr);
}

export function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

export function repeatString(str, n) {
  return Array(n).fill(str).join(" ");
}

export function sumOdd(arr) {
  return arr.filter((n) => n % 2 !== 0).reduce((sum, n) => sum + n, 0);
}

export function sumGreaterThan(arr, n) {
  return arr.filter((num) => num > n).reduce((sum, num) => sum + num, 0);
}

export function formatDate(dateStr) {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

export function firstThree(arr) {
  return arr.slice(0, 3);
}

export function containsChar(str, char) {
  return str.includes(char);
}

export function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}

export function countOccurrences(arr, target) {
  return arr.filter((item) => item === target).length;
}

export function filterOdd(arr) {
  return arr.filter((n) => n % 2 !== 0);
}

export function greaterThan(arr, threshold) {
  return arr.filter((num) => num > threshold);
}

export function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export function separateEvenOdd(arr) {
  return {
    even: arr.filter((n) => n % 2 === 0),
    odd: arr.filter((n) => n % 2 !== 0),
  };
}

export function sortAsc(arr) {
  return [...arr].sort((a, b) => a - b);
}

export function sumEvenIndex(arr) {
  return arr.reduce(
    (sum, num, index) => (index % 2 === 0 ? sum + num : sum),
    0,
  );
}

export function multiplyByTwo(arr) {
  return arr.map((n) => n * 2);
}

export function arrayToString(arr) {
  return arr.join("");
}
