const allButtonElm = document.querySelectorAll(".btn");
const displayElm = document.querySelector(".display");
let displayString = "";

const operators = ["*", "+", "-", "/", "%"];
let lastOperator = "";

const sound = new Audio("./assets/wrongAnswer.mp3");

const buttonAction = (value) => {
  if (value === "AC") {
    displayString = "";
    return display(displayString);
  }
  if (value === "=") {
    const lastChar = displayString[displayString.length - 1];
    if (operators.includes(lastChar)) {
      displayString = displayString.slice(0, -1);
    }
    return totalDisplay(displayString);
  }

  //show the last clicked operator only
  if (operators.includes(value)) {
    lastOperator = value;
    const lastChar = displayString[displayString.length - 1];
    if (operators.includes(lastChar)) {
      displayString = displayString.slice(0, -1);
    }
  }

  if (value === "C") {
    displayString = displayString.slice(0, -1);
    return display(displayString);
  }

  //  allow only one dot per number set
  if (value === ".") {
    const lastOperatorIndex = displayString.lastIndexOf(lastOperator);
    const lastNumberSet = displayString.slice(lastOperatorIndex);

    if (lastNumberSet.includes(".")) {
      return;
    }
  }

  displayString += value;
  display(displayString);
};

allButtonElm.forEach((btn) => {
  btn.addEventListener("mousedown", () => {
    btn.style.scale = ".9";
  });
  btn.addEventListener("click", () => {
    btn.style.scale = "1";
    displayElm.classList.remove("prank");
    const value = btn.innerText;
    buttonAction(value);
  });
});

const display = (str) => {
  displayElm.innerText = str || "0.0";
};

const totalDisplay = (value) => {
  const randomNumber = randomValue();
  if (randomNumber) {
    displayElm.classList.add("prank");
    sound.play();
  }
  const total = eval(value) + randomNumber;
  displayString = total;
  display(displayString);
};

const randomValue = () => {
  const num = Math.round(Math.random() * 10);
  return num < 6 ? num : 0;
};

//binding keyboard with browser app
document.addEventListener("keypress", (e) => {
  console.log(e);
});
