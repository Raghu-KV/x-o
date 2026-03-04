let clicks = 1;

//handle winnng state
const winningObj = {
  one: 0,
  two: 0,
  three: 0,
  four: 0,
  five: 0,
  six: 0,
  seven: 0,
  eight: 0,
  nine: 0,
};

document.addEventListener("click", (event) => {
  if (clicks % 2 === 0) {
    event.target.innerText = "O";
  } else {
    event.target.innerText = "X";
  }

  const classNameDiv = event.target.classList[1];
  winningObj[classNameDiv] = clicks % 2 === 0 ? "O" : "X";

  const xArray = [];
  const oArray = [];

  for (key in winningObj) {
    if (winningObj[key] === "X") {
      console.log(key, "has X in it");

      if (!xArray.includes(key)) {
        xArray.push(key);
      }
    }

    if (winningObj[key] === "O") {
      console.log(key, "has O in it");
      if (!oArray.includes(key)) {
        oArray.push(key);
      }
    }
  }

  console.log(xArray);

  if (
    xArray.includes("one") &&
    xArray.includes("two") &&
    xArray.includes("three")
  ) {
    alert("X Won!");
    location.reload();
  }

  if (xArray.length === 5) {
    alert("Draw");
    location.reload();
  }

  clicks++;
});
