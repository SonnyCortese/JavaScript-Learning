let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");

let count = 0;

function increment() {
  count += 1;
  countEl.innerText = count;
}

function reset() {
  console.log(`Counter has been reset at ${count} customers.`);
  count = 0;
  countEl.innerText = count;
}

function save() {
  let countStr = count + " - ";
  saveEl.innerText += countStr;

  console.log(`You have recorded ${count} customers.`);
}

function saveReset() {
  let countStr = " " + count + " - ";
  saveEl.innerText += countStr;

  console.log(`You have recorded ${count} customers.`);
  count = 0;
  countEl.innerText = count;
}
function clearSaves() {
  saveEl.innerText = "Previous Saves: ";
}

function wipeAll() {
  saveEl.innerText = "Previous Saves: ";
  count = 0;
  countEl.innerText = count;
}
