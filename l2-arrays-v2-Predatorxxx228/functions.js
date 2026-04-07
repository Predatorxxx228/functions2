import { findMin, calculateSum, getOddNumbers, getUnion, findSmallestElement } from "./index.js";

console.log("Минимальный элемент: "+findMin([1, 22, -8, 0]));
console.log("Сумма элементов: "+calculateSum([1, 2, 3, 4, 5, 6, 7, 8, 9]));
console.log("Нечетные элементы: "+getOddNumbers([1, 2, 3, 4, 5, 6, -44, 0, -25]));
console.log("Сумма массивов: "+getUnion([1, 2], ['soldiers']));
console.log("Минимальный элемент среди массивов: "+findSmallestElement([[-100, -7], [11, 2], [[[52,0]]]]));