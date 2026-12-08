const change = (amount, coins) => {
  let index = 0;
  let  ans = result(amount, coins, index);
  return ans;
};

const result = (amount, coins, index) => {
  if (amount == 0) {
    return 1;
  }

  if (amount < 0) {
    return 0;
  }
  if (index >= coins.length) {
    return 0;
  }

  let include = result(amount - coins[index], coins, index);

  let exclude = result(amount, coins, index + 1);

  let ans = include + exclude;

  return ans;
};

const coins = [1, 2, 5];

console.log(change(coins, 5));
