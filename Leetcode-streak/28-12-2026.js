var minLights = function (lights) {
  const visible = new Array(lights.length).fill(false);
  let n = lights.length;
  for (let i = 0; i < lights.length; i++) {
    if (lights[i] > 0) {
      let start = Math.max(0, i - lights[i]);
      let end = Math.min(n - 1, i + lights[i]);

      for (let j = start; j <= end; j++) {
        visible[j] = true;
      }
    }
  }

  let count = 0;

  for (let i = 0; i < n; i++) {
    if (!visible[i]) {
      count++;
      for (let j = Math.max(0, i - 1); j <= Math.min(n - 1, i + 1); j++) {
        visible[j] = true;
      }
    }
  }

  
  return count;
};

const lights = [0, 0, 0];
console.log(minLights(lights));
