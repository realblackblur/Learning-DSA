// Third Largest Distinct Value (Easy)
function thirdLargest(nums: number[]): number | null {
  let largest: number | null = null;
  let secLargest: number | null = null;
  let third: number | null = null;

  for (const n of nums) {
    if (largest === null || largest < n) {
      third = secLargest;
      secLargest = largest;
      largest = n;
    } else if (n < largest && (secLargest === null || secLargest < n)) {
      third = secLargest;
      secLargest = n;
    } else if (
      secLargest !== null &&
      n < secLargest &&
      (third === null || third < n)
    ) {
      third = n;
    }
  }
  return third;
}

//How to Recognize This Next Time: a problem asks for the top 2 or 3 values, and you can get them without sorting everything.
