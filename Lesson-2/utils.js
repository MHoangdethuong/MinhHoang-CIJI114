// Bài 1
export function sumArray(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}
// Bài 2
export function countOccurrences(arr, value) {
  return arr.filter((item) => item === value).length;
}
// Bài 3
export function removeDuplicates(arr) {
  return [...new Set(arr)];
}
// Bài 4
export function flattenArray(arr) {
  return arr.flat();
}
// Bài 5
export function isSymmetric(arr) {
  return arr.every((item, i) => item === arr[arr.length - 1 - i]);
}
// Bài 6
export function findSecondLargest(arr) {
  const unique = [...new Set(arr)].sort((a, b) => b - a);
  return unique[1];
}
// Bài 7
export function sortProductsByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}
// Bài 8
export function findMostExpensiveProduct(products) {
  return products.reduce((max, p) => (p.price > max.price ? p : max), products[0]);
}
// Bài 9
export function groupByType(arr) {
  return arr.reduce((groups, item) => {
    (groups[item.type] ??= []).push(item.name);
    return groups;
  }, {});
}
// Bài 10
export function isSubset(arr1, arr2) {
  return arr2.every((item) => arr1.includes(item));
}
// Bài 11
export function findMaxKey(obj) {
  return Object.keys(obj).reduce((maxKey, key) => (obj[key] > obj[maxKey] ? key : maxKey));
}
// Bài 12
export function mergeObjectsSumValues(obj1, obj2) {
  const result = { ...obj1 };
  for (const key in obj2) {
    result[key] = (result[key] ?? 0) + obj2[key];
  }
  return result;
}
// Bài 13
export function countElements(arr) {
  return arr.reduce((counts, item) => {
    counts[item] = (counts[item] ?? 0) + 1;
    return counts;
  }, {});
}
// Bài 14
export function cleanObject(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== null && value !== undefined)
  );
}
// Bài 15
export function hasDuplicate(arr) {
  return new Set(arr).size !== arr.length;
}
// Bài 16
export function sumByGroup(arr) {
  return arr.reduce((sums, item) => {
    sums[item.type] = (sums[item.type] ?? 0) + item.price;
    return sums;
  }, {});
}
// Bài 17
export function uniqueValues(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}
// Bài 18
export function isPermutation(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  const sorted1 = [...arr1].sort();
  const sorted2 = [...arr2].sort();
  return sorted1.every((item, i) => item === sorted2[i]);
}
// Bài 19
export function findLongestString(arr) {
  return arr.reduce((longest, str) => (str.length > longest.length ? str : longest), arr[0]);
}
// Bài 20
export function intersection(arr1, arr2) {
  return arr1.filter((item) => arr2.includes(item));
}
// Bài 21
export function filterByMinValue(arr, minValue) {
  return arr.filter((n) => n >= minValue);
}
// Bài 22
export function findLongestValue(obj) {
  return Object.values(obj).reduce((longest, val) => (val.length > longest.length ? val : longest));
}
// Bài 23
export function groupByFirstLetter(arr) {
  return arr.reduce((groups, word) => {
    const letter = word[0].toLowerCase();
    (groups[letter] ??= []).push(word);
    return groups;
  }, {});
}
// Bài 24
export function getAdults(people) {
  return people.filter((person) => person.age >= 18);
}
// Bài 25
export function convertToArray(obj) {
  return Object.entries(obj);
}
// Bài 26
export function sortStringsByLength(arr) {
  return [...arr].sort((a, b) => a.length - b.length);
}
// Bài 27
export function sumByKey(arr, key) {
  return arr.reduce((sum, item) => sum + item[key], 0);
}
// Bài 28
export function countWords(str) {
  return str.trim().split(/\s+/).filter(Boolean).length;
}
// Bài 29
export function findMinKey(obj) {
  return Object.keys(obj).reduce((minKey, key) => (obj[key] < obj[minKey] ? key : minKey));
}