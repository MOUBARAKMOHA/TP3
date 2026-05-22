function genreChanged(){
  const select = document.querySelector('select');
    const selectedOption = select.options[select.selectedIndex];

    console.log("Option sélectionnée :", {
        texte: selectedOption.textContent,
        valeur: selectedOption.value
    });
}


function genreChanged2(){
  const select = document.querySelector('select');
    const selectedOption = select.options[select.selectedIndex];

    console.log("Option sélectionnée :", {
        texte: selectedOption.textContent,
        valeur: selectedOption.value
    });
}