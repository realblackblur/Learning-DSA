//Rotate Array (Medium)
function rotate(nums: number[], k: number): void {
  const result: number[] = new Array(nums.length);

  for (let i = 0; i < nums.length; i++) {
    const newPosition = (i + k) % nums.length;
    result[newPosition] = nums[i]!;
  }

  for (let i = 0; i < nums.length; i++) {
    nums[i] = result[i]!;
  }
}

const arr = [10, 20, 30];
rotate(arr, 4);
console.log(arr);


