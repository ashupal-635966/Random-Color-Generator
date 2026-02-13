function genRandomColor() {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);

  let color = `rgb(${red}, ${green}, ${blue})`;
  console.log(color);
  let colorBox = document.querySelector("#color-box");
  let colorText = document.querySelector("#color");
  colorBox.style.backgroundColor = color;
  colorText.innerHTML = color;
}

document.querySelector("#colgen").addEventListener("click", genRandomColor);

window.addEventListener("load", genRandomColor);
