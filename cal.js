function appendValue(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function deleteLast() {
  let display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    let display = document.getElementById("display");
    display.value = eval(display.value);
    console.log(display.value)
    
  } catch {
    console.log(
    document.getElementById("display").value = "Error")
  }
}