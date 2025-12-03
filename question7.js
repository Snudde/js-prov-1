// 7.1 Skriv kod som lägger till 10 button element till html-sidan i elementet <div> med id="my-buttons"
// Varje button ska innehålla en klass "primary" och texten "Button" + talet 1 till 10.
// Så här: <button class="primary">Button1</button> <button class="primary">Button2</button> ...
// Koden kan använda en for-loop

const buttonsContainer = document.getElementById("my-buttons");
function addButtons() {
  // Din kod här:
  for (let i = 0; i < 10; i++) {
    let btn = document.createElement("button");
    btn.innerHTML = `Button${i + 1}`;
    btn.classList.add("primary");
    btn.addEventListener("click", () => {
      btn.classList.toggle("secondary");
      btn.classList.toggle("primary");
    });
    buttonsContainer.appendChild(btn);
  }
}

addButtons();

// 7.2 Lägg till addEventlistener på varje button.
// Vid eventet "click" på button ska klassen ändras till "secondary"
