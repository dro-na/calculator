let display = document.querySelector(".display");
let buttons = Array.from(document.getElementsByClassName("button"));

buttons.map((button) => {
  button.addEventListener("click", (e) => {
    switch (e.target.innerText) {
      case "C":
        display.innerText = "";
        break;
      case "←":
        if(display.innerText){
            display.innerText = display.innerText.slice(0, -1);
        }
        break;
      case '=':
        try{
            display.innerText = Function('"use strict"; return (' + display.innerText + ')')();
        }catch{
            display.innerText = 'Syntax Error';
            setTimeout(() => {
                display.innerText = '';
            }, 1500); // Clear error after 1.5 seconds
        }
        break;
      default:
        // Clear display if it shows an error
        if(display.innerText === 'Syntax Error'){
            display.innerText = '';
        }
        display.innerText += e.target.innerText;
    }
  });
});
