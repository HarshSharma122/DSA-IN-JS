const pivotPoint = (arr) => {
  let n = arr.length;
  let s = 0;
  let e = n - 1;
  let ans = -1;

  while (s <= e) {
    let mid = Math.floor(s + (e - s) / 2);

    if (arr[mid] > arr[n - 1]) {
      ans = mid;
      s = mid + 1;
    } else {
      e = mid - 1;
    }
  }

  return ans;
};

const binarySearch = (arr, s, e, target) => {
  while (s <= e) {
    let mid = Math.floor(s + (e - s) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      s = mid + 1;
    } else {
      e = mid - 1;
    }
  }

  return -1;
};

const search = (arr, target) => {
  let pivot = pivotPoint(arr);
  if (pivot == -1) {
    let s = 0;
    let e = arr.length - 1;
    const binary = binarySearch(arr, s, e, target);
    return binary;
  }

  let leftSideStart = 0;
  let leftSideEnd = pivot;

  if (target >= arr[leftSideStart] && target <= arr[leftSideEnd]) {
    const find = binarySearch(arr, leftSideStart, leftSideEnd, target);
    return find;
  }

  let rightSideStart = pivot + 1;
  let rightSideEnd = arr.length - 1;

  if (target >= arr[rightSideStart] && target <= arr[rightSideEnd]) {
    const find = binarySearch(arr, rightSideStart, rightSideEnd, target);
    return find;
  }

  return -1;
};

const arr = [4, 5, 6, 7];

// console.log(pivotPoint(arr));
console.log(search(arr, 5));
