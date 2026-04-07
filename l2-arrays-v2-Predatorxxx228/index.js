export function findMin(numbers) {
  if (numbers.length === 0) {
    return [];
  }

  let min = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) {
      min = numbers[i];
    }
  }
  return min;
}

export function calculateSum(numbers) {
   if (numbers.length === 0) return 0;
  
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

export function getOddNumbers(numbers) {
 const oddNumbers = [];
  
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0) {
      oddNumbers.push(numbers[i]);
    }
  }
  
  return oddNumbers;
}

export function getUnion(values1, values2) {
   const massiveSum = [...values1, ...values2];

  return Array.from(new Set(massiveSum));
}

export function findSmallestElement(nestedArrs) {
  
}