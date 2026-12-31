//At Most Two Copies (Medium)
function keepAtMostTwo(nums: number[]): number {
  let count: number = 2;

  if (nums.length <= 2) {
    return nums.length;
  }

  for (let i = 2; i < nums.length; i++) {
    if (nums[count - 2] !== nums[i]) {
      nums[count] = nums[i]!;
      count++;
    }
  }
  return count;
}
