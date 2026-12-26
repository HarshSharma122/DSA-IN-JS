var minimizeTheDifference = function (mat, target) {
  let sum = 0;
  let row = 0;
  let ans = solve(mat, target, sum, row);
  return ans;
};
const solve = (mat, target, sum, row) => {
  if (row >= mat.length) {
    return Math.abs(target - sum);
  }
  let min = Infinity;
  for (const element of mat[row]) {
    let ans = solve(mat, target, sum + element, row + 1);
    min = Math.min(min, ans);
  }
  return min;
};
