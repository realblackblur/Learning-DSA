//Second Largest Element (Easy)
function secondLargest(arr: number[]): number | null {
  let largest: number | null = null;
  let secLargest: number | null = null;

  for (const n of arr) {
    if (largest === null || n > largest) {
      secLargest = largest;
      largest = n;
    } else if (n < largest && (secLargest === null || secLargest < n)) {
      secLargest = n;
    }
  }

  return secLargest;
}

console.log(secondLargest([-3, -23, -2, -1]));

/* In an interview, say it like this:
"One pass with constant work per element, so O(n) time. Only two stored values, so O(1) extra space." */
