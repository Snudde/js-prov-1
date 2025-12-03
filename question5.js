// 5. Skapa en funktion, removeDuplicates, som tar en array
// med element och returnerar en ny array där alla duplicerade
// element har tagits bort och endast unika element finns kvar.

function removeDuplicates(array) {
  // Din kod här
  return array.filter((number, index) => {
    return array.indexOf(number) === index;
  });
}
console.log(
  removeDuplicates([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ])
); // Ska logga [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
