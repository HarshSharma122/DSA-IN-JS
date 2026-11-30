var maxScore = function (cardPoints, k) {
  let maxscore = 0;
  let sum = 0;
  let count = 0;

  let j =1;
  for (let i = 0; i < cardPoints.length; i++) {
    sum += cardPoints[i];
    count++;

    if (count == k) {
        maxscore = Math.max(sum, maxscore);
        sum -= cardPoints[j];
        count = count - 1;
        j++;
    }
  }

  return maxscore;
};

const cardPoints = [11,49,100,20,86,29,72];
let k = 4;



console.log(maxScore(cardPoints, k));
