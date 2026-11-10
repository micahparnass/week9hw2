const boxes = document.querySelectorAll("input");
const message = document.getElementById("message");

const submitted = [false, false, false];

function submitAnswer(index) {
    const answer = boxes[index].value.trim();


submitted[index] = true;

  if (submitted.every(value => value === true)) {
    message.textContent = 'Your username: "Eaglespider58"';
  } else {
    message.textContent = "nice!";
  }
}


