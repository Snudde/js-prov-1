// 9.1 Hämta todo-data från denna url: https://jsonplaceholder.typicode.com/todos/
// Skriv ut html i <div> med id="todos" titeln på alla todo-objekt som har userId: 1

const todoContainer = document.getElementById("todos");

async function getTodos() {
  // Din kod här
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
    const data = await response.json();
    console.log(data);
    const filtered = data.filter((todo) => {
      return todo.userId === 1;
    });

    todoContainer.innerHTML = "";

    filtered.forEach((item) => {
      const div = document.createElement("div");
      const title = document.createElement("span");
      title.textContent = item.title;
      const br = document.createElement("br");
      const button = document.createElement("button");

      button.textContent = item.completed ? "Undo" : "Done";

      if (item.completed) {
        title.style.textDecoration = "line-through";
      } else {
        title.style.textDecoration = "none";
      }

      button.addEventListener("click", () => {
        button.classList.toggle("completed");
        button.classList.toggle("incomplete");
        button.textContent = button.textContent === "Done" ? "Undo" : "Done";
        if (title.style.textDecoration === "line-through") {
          title.style.textDecoration = "none";
        } else {
          title.style.textDecoration = "line-through";
        }
      });

      div.appendChild(title);
      div.appendChild(br);
      div.appendChild(button);
      todoContainer.appendChild(div);
    });
  } catch (error) {
    console.log("Något gick fel:", error);
  }
}

getTodos();

// 9.2 Lägg till en done-knapp under varje titel. Om todo-objektet är genomfört,
// alltså completed: true, så ska det stå "Undo" på knappen annars "Done"

// 9.3 Knappen ska kunna växla mellan "Undo" och "Done" när man trycker på den.
// Om det står "Undo" på knappen ska titeln vara genomstruken, alltså i css:
// text-decoration: line-through;
// Annars ska den inte vara det.
