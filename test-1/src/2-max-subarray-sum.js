export function maxSubarraySum(numbers, length) {
  if (length <= 0 || length > numbers.length) {
    return null;
  }

  let currentSum = 0;

  for (let i = 0; i < length; i++) {
    currentSum += numbers[i];
  }

  let maxSum = currentSum;

  for (let i = length; i < numbers.length; i++) {
    currentSum = currentSum - numbers[i - length] + numbers[i];

    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
  }

  return maxSum;
}
