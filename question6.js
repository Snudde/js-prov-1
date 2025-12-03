// 6.  Skriv klart funktionen addBgColor.
// addBgColor tar in ett DOM-element och en färg-kod. Använd <div id="my-element"
// addBgColor ska uppdatera elementets style med färgkoden.

const myElement = document.getElementById("my-element");

function addBgColor(element, color) {
  // Din kod här:
  element.style.backgroundColor = color;
}

addBgColor(myElement, "#ff0000"); // Ska göra elementet rött
